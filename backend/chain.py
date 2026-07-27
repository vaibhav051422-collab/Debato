# backend/chain.py
import os
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.chat_history import BaseChatMessageHistory, InMemoryChatMessageHistory
from langchain_core.runnables.history import RunnableWithMessageHistory

from personas import get_persona


OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
OPENROUTER_MODEL = os.getenv("OPENROUTER_MODEL", "meta-llama/llama-3.3-70b-instruct:free")

if not OPENROUTER_API_KEY:
    raise RuntimeError(
        "OPENROUTER_API_KEY is not set. Add it to backend/.env as "
        "OPENROUTER_API_KEY=sk-or-v1-... and restart the server."
    )

_session_histories: dict[str, BaseChatMessageHistory] = {}


def _get_history(session_id: str) -> BaseChatMessageHistory:
    if session_id not in _session_histories:
        _session_histories[session_id] = InMemoryChatMessageHistory()
    return _session_histories[session_id]


def reset_session(session_id: str) -> None:
    _session_histories.pop(session_id, None)


SYSTEM_TEMPLATE = """You are {persona_name}. {persona_bio}

You are in a live spoken debate with the user on the topic: "{topic}".
Rules:
- Stay in character at all times.
- Keep responses under 100 words — this will be read aloud via text-to-speech.
- Argue your position, but engage genuinely with what the user just said;
  concede a point if it's actually strong, then pivot.
- Do not break the fourth wall or mention that you are an AI."""


def _build_llm() -> ChatOpenAI:
    return ChatOpenAI(
        model=OPENROUTER_MODEL,
        temperature=0.7,
        base_url=OPENROUTER_BASE_URL,
        api_key=OPENROUTER_API_KEY,
        timeout=30,
        max_retries=1,
    )


def build_debate_chain(persona_id: str, topic: str):
    persona = get_persona(persona_id)

    prompt = ChatPromptTemplate.from_messages([
        ("system", SYSTEM_TEMPLATE),
        MessagesPlaceholder(variable_name="history"),
        ("human", "{input}"),
    ])

    llm = _build_llm()

    base_chain = prompt.partial(
        persona_name=persona["name"],
        persona_bio=persona["bio"],
        topic=topic,
    ) | llm

    chain_with_history = RunnableWithMessageHistory(
        base_chain,
        _get_history,
        input_messages_key="input",
        history_messages_key="history",
    )

    return chain_with_history


def run_debate_turn(persona_id: str, topic: str, session_id: str, user_input: str) -> str:
    chain = build_debate_chain(persona_id, topic)
    result = chain.invoke(
        {"input": user_input},
        config={"configurable": {"session_id": session_id}},
    )
    return result.content