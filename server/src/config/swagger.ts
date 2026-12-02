
import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Dama Shop API",
      version: "1.0.0",
      description:
        "REST API documentation for the Dama Shop e-commerce application.",
    },
    servers: [
      {
        url: "/",
        description: "Current server",
      },
    ],
    tags: [
      {
        name: "Health",
        description: "API and database health checks",
      },
      {
        name: "Products",
        description: "Product catalog operations",
      },
      {
        name: "Categories",
        description: "Product category operations",
      },
    ],
  },
  apis: ["./src/modules/**/*.ts", "./src/server.ts"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
