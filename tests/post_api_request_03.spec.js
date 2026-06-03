

//load the playwright model, faker and Luxon for dynamic data generation and date manipulation

const{test, expect} = require('@playwright/test');
import{faker} from '@faker-js/faker';
const {DateTime} = require  (`luxon`);




//write the test 
test('Create POST API Request using Dynamic request body', async({request})=>{
      
   const firstname =faker.person.firstName();
   const lastname = faker.person.lastName();
   const totalprice = faker.number.int(1000);

  const CheckinDate = DateTime.now().toFormat(`yyyy-MM-dd`);
  const CheckOutDate = DateTime.now().plus({days:7}).toFormat(`yyyy-MM-dd`);


    //create POST api Request
const apiResponse =await request.post(`/booking`, {
    data: {
    "firstname": firstname,
    "lastname": lastname,
    "totalprice": totalprice,
    "depositpaid": true,
    "bookingdates": {
        "checkin": CheckinDate,
        "checkout": CheckOutDate,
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
await expect(postApiResponseBody.booking).toHaveProperty("firstname", firstname);

// Validate nested Json Object
await expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkin", CheckinDate);
await expect(postApiResponseBody.booking.bookingdates).toHaveProperty("checkout", CheckOutDate);




});

