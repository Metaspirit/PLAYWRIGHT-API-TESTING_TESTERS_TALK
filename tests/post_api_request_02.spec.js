

//load the playwright model
const{test, expect} = require('@playwright/test');
const bookingAPIRequestBody = require('../test-data/post-request-body.json');


//write the test 
test('Create POST Request using static JSON file', async({request})=>{

    //create POST api Request
const apiResponse =await request.post(`/booking`, {
    data: bookingAPIRequestBody
    
    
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

