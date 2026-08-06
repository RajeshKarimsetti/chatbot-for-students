import logging

logger = logging.getLogger(__name__)

class SpeechService:
    """Service wrapper for Speech-to-Text and Text-to-Speech transformations."""

    @staticmethod
    def process_transcript(transcript: str) -> str:
        """Clean and normalize spoken text transcript from frontend Web Speech API."""
        if not transcript:
            return ""
        cleaned = transcript.strip()
        logger.info(f"Processed voice input transcript: '{cleaned}'")
        return cleaned

    @staticmethod
    def generate_tts_payload(text: str) -> dict:
        """Format response payload with TTS hints for frontend speech synthesis."""
        return {
            "text": text,
            "speech_enabled": True,
            "voice_pitch": 1.0,
            "voice_rate": 1.0
        }
