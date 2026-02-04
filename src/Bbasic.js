import axios from 'axios';
import React from 'react';

const Bbasic = () => {
    function data() {
        axios.get('http://localhost:3200/signup')
            .then(data => {
                console.log(data);
            })
    }
    return (
        <div>
            <button onClick={data}>darshan</button>
        </div>
    );
};

export default Bbasic;