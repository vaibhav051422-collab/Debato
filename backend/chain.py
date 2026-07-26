
from langchain_openai import ChatOpenAI
from langchain.chains import ConversationChain
from langchain.memory import ConversationBufferMemory
from langchain.prompts import PromptTemplate

from personas import get_persona


_session_memories: dict[str, ConversationBufferMemory] = {}


def _get_memory(session_id: str) -> ConversationBufferMemory:
    if session_id not in _session_memories:
        _session_memories[session_id] = ConversationBufferMemory(memory_key="history")
    return _session_memories[session_id]


def reset_session(session_id: str) -> None:
    _session_memories.pop(session_id, None)


PROMPT_TEMPLATE = """You are {persona_name}. {persona_bio}

You are in a live spoken debate with the user on the topic: "{topic}".
Rules:
- Stay in character at all times.
- Keep responses under 100 words — this will be read aloud via text-to-speech.
- Argue your position, but engage genuinely with what the user just said;
  concede a point if it's actually strong, then pivot.
- Do not break the fourth wall or mention that you are an AI.

Conversation so far:
{history}

User: {input}
{persona_name}:"""


def build_debate_chain(persona_id: str, topic: str, session_id: str) -> ConversationChain:
    persona = get_persona(persona_id)

    prompt = PromptTemplate(
        input_variables=["history", "input"],
        partial_variables={
            "persona_name": persona["name"],
            "persona_bio": persona["bio"],
            "topic": topic,
        },
        template=PROMPT_TEMPLATE,
    )

    llm = ChatOpenAI(model="gpt-4o", temperature=0.7)

    chain = ConversationChain(
        llm=llm,
        memory=_get_memory(session_id),
        prompt=prompt,
    )
    return chain