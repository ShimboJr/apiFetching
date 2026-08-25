import React, {useEffect, useState} from 'react';
import "../App.css";
import apiURL from "../api.js";

const Fetch = () => {

const [students, setStudent] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
      apiURL.get('/get-data')
          .then((res) => {
            const data = res.data.allStudent
            // console.log(data)
            setStudent(data)
            setLoading(false)
          })
          .catch((error) => {
            setError(error)
            setLoading(false)
          })
    }, []);

    return (
        <>

            <h1>Student Data</h1>
            {loading ?
                <div class="wrapper-grid">
                    <div class="cube">
                        <div class="face face-front">L</div>
                        <div class="face face-back"></div>
                        <div class="face face-right"></div>
                        <div class="face face-left"></div>
                        <div class="face face-top"></div>
                        <div class="face face-bottom"></div>
                    </div>

                    <div class="cube">
                        <div class="face face-front">O</div>
                        <div class="face face-back"></div>
                        <div class="face face-right"></div>
                        <div class="face face-left"></div>
                        <div class="face face-top"></div>
                        <div class="face face-bottom"></div>
                    </div>

                    <div class="cube">
                        <div class="face face-front">A</div>
                        <div class="face face-back"></div>
                        <div class="face face-right"></div>
                        <div class="face face-left"></div>
                        <div class="face face-top"></div>
                        <div class="face face-bottom"></div>
                    </div>

                    <div class="cube">
                        <div class="face face-front">D</div>
                        <div class="face face-back"></div>
                        <div class="face face-right"></div>
                        <div class="face face-left"></div>
                        <div class="face face-top"></div>
                        <div class="face face-bottom"></div>
                    </div>

                    <div class="cube">
                        <div class="face face-front">I</div>
                        <div class="face face-back"></div>
                        <div class="face face-right"></div>
                        <div class="face face-left"></div>
                        <div class="face face-top"></div>
                        <div class="face face-bottom"></div>
                    </div>

                    <div class="cube">
                        <div class="face face-front">N</div>
                        <div class="face face-back"></div>
                        <div class="face face-right"></div>
                        <div class="face face-left"></div>
                        <div class="face face-top"></div>
                        <div class="face face-bottom"></div>
                    </div>

                    <div class="cube">
                        <div class="face face-front">G</div>
                        <div class="face face-back"></div>
                        <div class="face face-right"></div>
                        <div class="face face-left"></div>
                        <div class="face face-top"></div>
                        <div class="face face-bottom"></div>
                    </div>
                </div>
                :
                <div>
                    {students.map((student, index) => (
                        <div key={index}>
                            <p>{index + 1}</p>
                            <p>{student.email}</p>
                            <p>{student.firstName}</p>
                            <p>{student.lastName}</p>
                            <p>{student.activeStatus ? 'Active' : 'Not Active'}</p>
                        </div>
                    ))}
                </div>

            }

        </>
    )
}

export default Fetch