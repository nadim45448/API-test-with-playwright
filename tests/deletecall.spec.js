import {test, expect} from "@playwright/test"
test ("Delete example",async function({request})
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
   

    //get token
    const response =await request.post("https://restful-booker.herokuapp.com/auth",{headers:{"Content-Type":"application/json"},data:authData})
    const josnResponse = await response.json()
    const authToken = josnResponse.token 
    console.log("Token is "+authToken)

    // creating a booking
    const newBookingResponse = await request.post("https://restful-booker.herokuapp.com/booking",{headers:{"Content-Type":"application/json"},data:userData})
    const newBookingResponseJosn =await newBookingResponse.json()
    // console.log(newBookingResponseJosn)
    const bookingID=newBookingResponseJosn.bookingid
    console.log("New booking id "+bookingID)







    const deleteResponse = await request.delete("https://restful-booker.herokuapp.com/booking/"+bookingID,
        {headers:{"Content-Type":"application/json","Cookie":"token="+authToken}}
    )
    console.log(deleteResponse.status())
    console.log(deleteResponse.statusText())





















    

})