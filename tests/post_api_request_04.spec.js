

//load the playwright model
const{test, expect} = require('@playwright/test');
//load the dynamic request body from json file
const bookingAPIRequestBody = require('../test-data/post_dynamic_request_body.json');
//import the string format function from common utils file
import {stringFormat} from '../utils/common.js';


//write the test 
test('Create POST API request using Dynamic JSON file', async({request})=>{

    const dynamicsRequestBody =stringFormat(JSON.stringify(bookingAPIRequestBody), "Testers talk cypress", "Testers Talk JavaScript","apple");
    //create POST api Request
const apiResponse =await request.post(`/booking`, {
    data: JSON.parse(dynamicsRequestBody)
    
    
})
const postApiResponseBody = await apiResponse.json();
console.log(postApiResponseBody);

//Validate Status code
await expect(apiResponse.status()).toBe(200);
await expect(apiResponse.ok()).toBeTruthy();

//vslidate a json API Response
await expect(postApiResponseBody.booking).toHaveProperty("firstname", "Testers talk cypress"); 

// Validate nested Json Object
await expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkin", "2025-01-01");
await expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkout", "2026-01-01");




});

