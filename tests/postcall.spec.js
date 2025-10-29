import {test, expect} from "@playwright/test"

test("Post calll example with Token and Booking ID", async function ({request}){
    const authdata = {
        "username":"admin",
        "password":"password123"
    }

   const response =  await request.post("https://restful-booker.herokuapp.com/auth",{headers:{"Content-Type":"application/json"},data:authdata})

    const respStatus = response.status()
    const responseData = response.json()
    expect(responseData.token).not.toBeNull()


})

test("Post call example with Booking ID", async function({request}){
    const bookingData = {
        
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
        
    }
    const response = await request.post("https://restful-booker.herokuapp.com/booking", {headers:{"Content-Type": "application/json"},data:bookingData})
    const responseData = await response.json()
    console.log(responseData)
    console.log(response.status())

})