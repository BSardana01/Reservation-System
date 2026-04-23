async function bookTicket (idx, reqBody) {

  const baseURL = `http://localhost:3000`;

 

  const response = await fetch(`${baseURL}/v1/bookings`, {

    method: 'POST',
    body: JSON.stringify(reqBody),
  });

 

  if (!response.ok) {

    const errorData = await response.json();

    console.error(`Error booking ticket:${idx}`, errorData);

    return;

  }

 

  return response.json();

}

 gopikrishna.s@postman.com







async function main () {

  const [ticket1, ticket2] = await Promise.all([

    bookTicket(1, {
        "userId": "69e9f8094b8cdae73f0163dd",
                    "venueId": "69e9f81c4b8cdae73f0163de",
                    "seatId": "69e9f8364b8cdae73f0163e1",
                    "startTime": "2026-04-23T10:48:15.477Z",
                    "endTime": "2026-04-23T11:48:15.477Z"
        }),

    bookTicket(2, {
        "userId": "69e9fa624b8cdae73f0163e7",
                    "venueId": "69e9f81c4b8cdae73f0163de",
                    "seatId": "69e9f8364b8cdae73f0163e1",
                    "startTime": "2026-04-23T10:48:15.477Z",
                    "endTime": "2026-04-23T11:48:15.477Z"
        }),

  ]);

 

  console.log('Tickets booked:', ticket1, ticket2);

}

 

main().catch((error) => {

  console.error('Error in main:', error);

});