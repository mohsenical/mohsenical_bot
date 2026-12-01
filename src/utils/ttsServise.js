
const { EdgeTTS } = require("node-edge-tts");
const fs = require("fs/promises");
const path = require("path");

const generateVoice = async (text, voice, lang, outputPath) => {
    try {
        await fs.mkdir(path.dirname(outputPath), {
            recursive: true
        });

        const tts = new EdgeTTS({
            voice,
            lang,
            outputFormat: "audio-24khz-48kbitrate-mono-mp3",
            proxy: "http://127.0.0.1:12334",
            timeout: 60000
        });

        await tts.ttsPromise(text.trim(), outputPath);

        return outputPath;

    } catch (error) {
        console.error("TTS Service Error:", error);
        throw error;
    }
};

module.exports = { generateVoice };
