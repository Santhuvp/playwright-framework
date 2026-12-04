import {test,expect} from '@playwright/test';

test.use({ baseURL : 'https://restful-booker.herokuapp.com'});
 const newBooking = {firstname: 'Sam' ,lastname : 'Anderson',totalprice : 134,depositpaid: true,bookingdates : { checkin : '2026-01-01' , checkout : '2026-01-05'},additionalneeds : 'Breakfast'};

test('GET /booking returns a list of bookings',async({request}) =>
{
const response = await request.get('/booking');
 expect(response.status()).toBe(200); 
 const bookings = await response.json();
 expect(Array.isArray(bookings)).toBe(true);
 expect(bookings.length).toBeGreaterThan(0);
});

test('POST /booking creates a booking',async({request})=>
{
  
const response = await request.post('/booking',{ data : newBooking });

expect(response.status()).toBe(200);
const body = await response.json();
expect(body.bookingid).toBeDefined();
expect(body.booking.firstname).toBe('Sam');
expect(body.booking.totalprice).toBe(134);

});

test('a created booking can be fetched by its id',async({request}) => 
{
    //Create a new booking
    
const response = await request.post('/booking',{data : newBooking});
const {bookingid} = await response.json();

//Fetch the booking by its id
const getresponse = await request.get(`/booking/${bookingid}`);

//Check
expect(getresponse.status()).toBe(200);
const saved = await getresponse.json();
expect(saved.firstname).toBe('Sam');


})
;

test('Delete a booking by its id',async({request})=>
{
    //Create a new booking
const createResponse = await request.post('/booking',{data:newBooking});
const {bookingid}= await createResponse.json();

//Get Auth token
const authResponse = await request.post('/auth',{data : {username:'admin', password:'password123'} });
const {token} = await authResponse.json();

//Delete the booking by its id
const deleteResponse = await request.delete(`/booking/${bookingid}`, {headers:{Cookie : `token=${token}`}},);
console.log(deleteResponse.status());
expect(deleteResponse.status()).toBe(201);

//Check that the booking is deleted
const getResponse = await request.get(`/booking/${bookingid}`);
expect(getResponse.status()).toBe(404);
});