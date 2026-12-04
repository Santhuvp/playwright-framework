import {test as base,expect} from '@playwright/test';

const newBooking = {firstname: 'Sam' ,lastname : 'Anderson',totalprice : 134,depositpaid: true,bookingdates : { checkin : '2026-01-01' , checkout : '2026-01-05'},additionalneeds : 'Breakfast'};


const test = base.extend<{booking : {id : number}}> ({
    booking : async({request},use) => {

        // SETUP: create a booking
        const createResponse = await request.post('/booking',{data : newBooking});
        const { bookingid } = await createResponse.json();

        // Use the booking id in the test
        await use({id : bookingid});

        //TEARDOWN: delete the booking
        const authResponse = await request.post('/auth',{data : {username : 'admin',password : 'password123'},});
        const {token} = await authResponse.json();
    const deleteResponse = await request.delete(`/booking/${bookingid}`,{headers : {Cookie :`token=${token}` },});
    expect(deleteResponse.status()).toBe(201);

},
});


test.use({ baseURL: 'https://restful-booker.herokuapp.com' });

test('a booking can be fetched by its id', async({request,booking}) =>
{
    const getResponse=await request.get(`/booking/${booking.id}`);
    expect(getResponse.status()).toBe(200);
    const saved = await getResponse.json();
    expect(saved.firstname).toBe('Sam');
});