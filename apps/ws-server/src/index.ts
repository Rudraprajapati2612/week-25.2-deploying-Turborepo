import { WebSocketServer } from "ws";
import {client} from "@repo/db/client"
const  server  = new WebSocketServer({
    port: 3001
});


server.on("connection", async (socekt)=>{

    await  client.user.create({
        data : {
            username : Math.random().toString(),
            password : Math.random().toString()
         
        }
    })
    
    socekt.send("Ho there you are conencted to the server")
})
