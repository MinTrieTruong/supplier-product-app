const swaggerJsDoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Supplier & Product API",
            version: "1.0.0",
        }
    },
    apis: ["./routes/*.js"]
};

module.exports = swaggerJsDoc(options);