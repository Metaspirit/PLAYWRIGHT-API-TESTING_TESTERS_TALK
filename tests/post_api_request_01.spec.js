

//load the playwright model
const{test, expect} = require('@playwright/test');


//write the test 
test('Create POST Request using static request body', async({request})=>{

    //create POST api Request
const apiResponse =await request.post(`/booking`, {
    data: {
    "firstname": "UwemAPI Tutorials234",
    "lastname": "In Carlisle234",
    "totalprice": 1000,
    "depositpaid": true,
    "bookingdates": {
        "checkin": "2025-01-01",
        "checkout": "2026-01-01"
    },
    "additionalneeds": "super bowls"
    }
})
const postApiResponseBody = await apiResponse.json();
console.log(postApiResponseBody);

//Validate Status code
await expect(apiResponse.status()).toBe(200);
await expect(apiResponse.ok()).toBeTruthy();

//vslidate a json API Response
await expect(postApiResponseBody.booking).toHaveProperty("firstname", "UwemAPI Tutorials234");

// Validate nested Json Object
await expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkin", "2025-01-01");
await expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkout", "2026-01-01");




});

