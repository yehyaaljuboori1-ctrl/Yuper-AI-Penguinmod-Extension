class YuperAI {

    constructor() {

        this.chatbots = {};

        // DEFAULT AI MODEL
        this.currentModel = "openai-fast";
    }

    getInfo() {

        return {

            id: 'yuperai',
            name: 'Yuper AI',

            color1: '#1e90ff',
            color2: '#0066cc',

            menuIconURI:
                'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiMxZTkwZmYiLz48dGV4dCB4PSIzMiIgeT0iNDIiIGZvbnQtc2l6ZT0iMzAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IndoaXRlIj5ZPC90ZXh0Pjwvc3ZnPg==',

            blockIconURI:
                'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTIiIGZpbGw9IiMxZTkwZmYiLz48dGV4dCB4PSIzMiIgeT0iNDIiIGZvbnQtc2l6ZT0iMzAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IndoaXRlIj5ZPC90ZXh0Pjwvc3ZnPg==',

            blocks: [

                // MAIN SECTION
                {
                    opcode: 'tellAI',
                    blockType: Scratch.BlockType.REPORTER,
                    text: 'tell AI [PROMPT]',
                    arguments: {
                        PROMPT: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'hello'
                        }
                    }
                },

                {
                    opcode: 'generateImage',
                    blockType: Scratch.BlockType.REPORTER,
                    text: 'generate image of [PROMPT]',
                    arguments: {
                        PROMPT: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'cute penguin'
                        }
                    }
                },

                {
                    opcode: 'createBot',
                    blockType: Scratch.BlockType.COMMAND,
                    text: 'make chatbot named [NAME] personality [PERSONALITY]',
                    arguments: {
                        NAME: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'Bob'
                        },
                        PERSONALITY: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'funny'
                        }
                    }
                },

                {
                    opcode: 'talkToBot',
                    blockType: Scratch.BlockType.REPORTER,
                    text: 'tell [MESSAGE] to chatbot [NAME]',
                    arguments: {
                        MESSAGE: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'hello'
                        },
                        NAME: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'Bob'
                        }
                    }
                },

                {
                    opcode: 'deleteBot',
                    blockType: Scratch.BlockType.COMMAND,
                    text: 'delete chatbot [NAME]',
                    arguments: {
                        NAME: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'Bob'
                        }
                    }
                },

                {
                    opcode: 'aiAvailable',
                    blockType: Scratch.BlockType.BOOLEAN,
                    text: 'is AI available'
                },

                // ADVANCED LABEL
                "--- Advanced ---",

                // SET MODEL
                {
                    opcode: 'setModel',
                    blockType: Scratch.BlockType.COMMAND,
                    text: 'set free API to [MODEL]',
                    arguments: {
                        MODEL: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'openai-fast'
                        }
                    }
                },

                // GET MODEL
                {
                    opcode: 'getModel',
                    blockType: Scratch.BlockType.REPORTER,
                    text: 'current free API'
                },

                // RESET MODEL
                {
                    opcode: 'resetModel',
                    blockType: Scratch.BlockType.COMMAND,
                    text: 'reset free API'
                },

                // RAW PROMPT
                {
                    opcode: 'rawPrompt',
                    blockType: Scratch.BlockType.REPORTER,
                    text: 'raw AI prompt [PROMPT]',
                    arguments: {
                        PROMPT: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'say hello'
                        }
                    }
                }
            ]
        };
    }

    // MAIN AI
    async tellAI(args) {

        try {

            const response = await fetch(
                "https://text.pollinations.ai/" +
                encodeURIComponent(args.PROMPT) +
                "?model=" + encodeURIComponent(this.currentModel)
            );

            const text = await response.text();

            return text.substring(0, 250);

        } catch {

            return "AI Error";
        }
    }

    // IMAGE
    generateImage(args) {

        return "https://image.pollinations.ai/prompt/" +
            encodeURIComponent(args.PROMPT);
    }

    // CREATE BOT
    createBot(args) {

        this.chatbots[args.NAME] = {
            personality: args.PERSONALITY
        };
    }

    // TALK TO BOT
    async talkToBot(args) {

        const bot = this.chatbots[args.NAME];

        if (!bot) {
            return "Chatbot not found";
        }

        try {

            const prompt =
                `${args.NAME} personality: ${bot.personality}. ` +
                `Reply to: ${args.MESSAGE}`;

            const response = await fetch(
                "https://text.pollinations.ai/" +
                encodeURIComponent(prompt) +
                "?model=" + encodeURIComponent(this.currentModel)
            );

            const text = await response.text();

            return text.substring(0, 250);

        } catch {

            return "AI Error";
        }
    }

    // DELETE BOT
    deleteBot(args) {

        delete this.chatbots[args.NAME];
    }

    // STATUS
    aiAvailable() {

        return true;
    }

    // SET MODEL
    setModel(args) {

        this.currentModel = args.MODEL;
    }

    // GET MODEL
    getModel() {

        return this.currentModel;
    }

    // RESET MODEL
    resetModel() {

        this.currentModel = "openai-fast";
    }

    // RAW PROMPT
    async rawPrompt(args) {

        try {

            const response = await fetch(
                "https://text.pollinations.ai/" +
                encodeURIComponent(args.PROMPT) +
                "?model=" + encodeURIComponent(this.currentModel)
            );

            return await response.text();

        } catch {

            return "AI Error";
        }
    }
}

Scratch.extensions.register(new YuperAI());