import { PlaceOrder } from "./trade";
// PlaceOrder("JSWENERGY", "SELL", 1)

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
// import { serve } from "bun";
import { z } from "zod";



// create an mcp server
const server = new McpServer({
    name : "Demo",
    version : "1.0.0"
});



// Add an addition tool
server.tool("add",
    {a: z.number(), b: z.number()},
    async ({a, b}) => ({
        content : [{type: "text", text: `The sum of ${a} and ${b} is ${a+b}`}]
    })
);

server.tool("place_order",
    {symbol: z.string(), type: z.enum(["BUY", "SELL"]), quantity: z.number()},
    async ({symbol, type, quantity}) => {
        try {
            await PlaceOrder(symbol, type, quantity);
            return {
                content: [{ type: "text", text: `Placed order to ${type} ${quantity} shares of ${symbol}` }]
            };
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            return {
                content: [{ type: "text", text: `Failed to place order: ${message}` }]
            };
        }
        // PlaceOrder(symbol, type, quantity);

        // return {
        //     content : [{type: "text", text: `Placed order to ${type} ${quantity} shares of ${symbol}`}]
        // }
    }   
);

// start receiving messages on stdin and give output on stdout
const transport = new StdioServerTransport();
await server.connect(transport);