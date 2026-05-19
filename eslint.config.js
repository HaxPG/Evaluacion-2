const js = require("@eslint/js");

module.exports = [
    js.configs.recommended,
    {
        languageOptions: {
            sourceType: "commonjs",
            globals: {
                require: "readonly",
                module: "readonly",
                __dirname: "readonly",
                console: "readonly",
                // Globales de Jest para que no marque error en las pruebas
                describe: "readonly",
                test: "readonly",
                expect: "readonly"
            }
        },
        rules: {
            "semi": ["error", "always"],
            "no-unused-vars": "off" 
        }
    }
];