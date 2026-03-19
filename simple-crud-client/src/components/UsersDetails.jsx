import React from 'react';
import { useLoaderData } from 'react-router';

const UsersDetails = () => {
    const user =useLoaderData();
    console.log(user)
    return (
        <div>
            <h3>users details</h3>
        </div>
    );
};

export default UsersDetails;