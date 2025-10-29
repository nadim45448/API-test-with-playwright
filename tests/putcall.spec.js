import {test, expect} from "@playwright/test"
test ("Put example",async function({request})
{
    const authData={
        "username" : "admin",
        "password" : "password123"

    }

    const userData={
        "firstname" : "Nadim",
        "lastname" : "Hossain",
        "totalprice" : 111,
        "depositpaid" : true,
        "bookingdates" : {
        "checkin" : "2025-01-01",
        "checkout" : "2025-01-01"
        },
        "additionalneeds" : "Breakfast"
    }
    const updatedBookingData ={
         "firstname" : "Hossain",
        "lastname" : "Nadim",
        "totalprice" : 350,
        "depositpaid" : false,
        "bookingdates" : {
        "checkin" : "2025-01-01",
        "checkout" : "2025-01-01"
        },
        "additionalneeds" : "Breakfast"

    }



    
    const response =await request.post("https://restful-booker.herokuapp.com/auth",{headers:{"Content-Type":"application/json"},data:authData})
    const josnResponse = await response.json()
    const authToken = josnResponse.token 
    console.log("Token is "+authToken)

    const newBookingResponse = await request.post("https://restful-booker.herokuapp.com/booking",{headers:{"Content-Type":"application/json"},data:userData})
    const newBookingResponseJosn =await newBookingResponse.json()
    // console.log(newBookingResponseJosn)
    const bookingID=newBookingResponseJosn.bookingid
    console.log("New booking id "+bookingID)

    //edit with put call
  const updatedResponse=  await request.put("https://restful-booker.herokuapp.com/booking/"+bookingID,
         {headers:{"Content-Type":"application/json","Accept":"application/json","Cookie":"token="+authToken},data:updatedBookingData}
        )
    const updatedResponseJson =await updatedResponse.json()
    console.log(updatedResponseJson)


})