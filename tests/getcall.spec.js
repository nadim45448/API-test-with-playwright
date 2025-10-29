import {test, expect} from "@playwright/test"

test ("Test Get API", async function ({request}) {
    const resp = await request.get("https://jsonplaceholder.typicode.com/posts/1")

    const respbody = await resp.body()
    // console.log(respbody)

    // get the response as json body
    const respJson = await resp.json()
    // console.log(respJson)

    const respBody = resp.headers()
    // console.log(respBody)
    // console.log(resp.headersArray())

    //status code and text
    const respStatus = resp.status()
    // console.log(respStatus)
    const respStatusText = resp.statusText()
    // console.log(respStatusText)

    expect(respStatus).toBe(200)
    expect(respJson).toHaveProperty("userId",1)
    expect(respJson.body).toContain("quia et")
    
})