import React from 'react';
import axios from 'axios';

const Abasic = () => {


    function data() {
        axios.get('http://localhost:2000/signup')

            .then(response => {
                console.log(response.data);
            })

    }











    return (
        <div>
            <h2>This is the Basic Component  </h2>
            <button onClick={data}>Click Me</button>
        </div>
    );
};


export default Abasic;