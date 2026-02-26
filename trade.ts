import { KiteConnect } from "kiteconnect";

const apiKey = "vxkq7hkprsnigh72";
const apiSecret = "82fhc06wkjbvmzwbe49dxa413uwh8yqm";
const requestToken = "1PuXI3WuireLVyiTQ4rNv5lRKOcPDQCx";

const kc = new KiteConnect({ api_key: apiKey });

const access_token = "XhwO9V8DizQcAu8Edxpln9KAyzwO8BlO"

// // apiKey and apiSecret, we get from zerodha account
// // requestToken - we get from redirected url
// // What I have understood is that apiKey is used to access zerodha and then zerodha redirects to our app with a request token(auth code)
// // Then this request token and apiSecret are then used to get access token
// // The access token is used to access "the data from the zerodha resource server"

console.log(kc.getLoginURL());

// async function init() {
//   try {
//     await generateSession();
//     await PlaceOrder();
//   } catch (err) {
//     console.error(err);
//   }
// }

async function generateSession() {
  try {
    // const response = await kc.generateSession(requestToken, apiSecret);
    // kc.setAccessToken(response.access_token);
    kc.setAccessToken(access_token)
    // console.log("response.access_token", response.access_token)
    // console.log("Session generated:", response);
  } catch (err) {
    console.error("Error generating session:", err);
  }
}

export async function PlaceOrder(symbol: string, type: "BUY"| "SELL", quantity: number) {
  try {
    // const profile = await kc.getProfile();
    generateSession()
    const profile = await kc.placeOrder("regular", {
        exchange: "BSE",
        tradingsymbol : symbol,
        transaction_type: type,
        quantity : quantity,
        product : "CNC",
        order_type : "MARKET",
      } 
    );
    console.log("PLaced order");
  } catch (err) {
    console.error("Error placing order:", err);
  }
}
// Initialize the API calls
// init();