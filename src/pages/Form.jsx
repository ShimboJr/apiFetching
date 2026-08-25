import React from "react";
import {useFormik} from "formik";
import * as Yup from 'yup';
import apiURL from "../api.js";


const Form = () => {
    const validationSchema = Yup.object({
        firstName: Yup.string().required("Firstname is Required"),
        lastName: Yup.string().required("Lastname is Required"),
        email: Yup.string().required("Email is Required").email("Invalid Email"),
        studentID: Yup.string().required("Student ID is Required"),
        activeStatus: Yup.boolean().required("Active Status is Required"),
        password: Yup.string().required("Password is Required").min(8, "Password must be at least 8 characters long"),
    })

    const formik = useFormik({
        initialValues: {
          firstName: "",
          lastName: "",
          email: "",
          studentID: "",
          activeStatus: true,
          password: ""
        },
        validationSchema: validationSchema,
        onSubmit: (values, {resetForm}) => {
            // console.log(values)
            apiURL.post('/save-data', values)
                .then((res) => {
                    console.log(res.data.message)
                    // console.log(res.data.savedStudent)
                    resetForm();
                })
                .catch((error) => {
                    console.log(error)
                })

        }
    })

    return (
        <>

        <h1>Formik Practice</h1>

            <form onSubmit={formik.handleSubmit}>
                <div>
                    <label htmlFor="firstName">Firstname:</label>
                    <input type="text"
                           name="firstName"
                           onChange={formik.handleChange}
                           onBlur={formik.handleBlur}
                           value={formik.values.firstName}
                           // {...formik.getFieldProps('firstName')}
                    />
                    {formik.touched.firstName && formik.errors.firstName ?
                        <p style={{color: 'red'}}>{formik.errors.firstName}</p> : null}
                </div>
                <div>
                    <label htmlFor="lastName">Lastname:</label>
                    <input type="text"
                           name="lastName"
                           onChange={formik.handleChange}
                           onBlur={formik.handleBlur}
                           value={formik.values.lastName}
                    />
                    {formik.touched.lastName && formik.errors.lastName ?
                        <p style={{color: 'red'}}>{formik.errors.lastName}</p> : null}
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input type="email"
                           name="email"
                           onChange={formik.handleChange}
                           onBlur={formik.handleBlur}
                           value={formik.values.email}
                    />
                    {formik.touched.email && formik.errors.email ?
                        <p style={{color: 'red'}}>{formik.errors.email}</p> : null}
                </div>
                <div>
                    <label htmlFor="studentID">Student ID:</label>
                    <input type="text"
                           name="studentID"
                           onChange={formik.handleChange}
                           onBlur={formik.handleBlur}
                           value={formik.values.studentID}
                    />
                    {formik.touched.studentID && formik.errors.studentID ?
                        <p style={{color: 'red'}}>{formik.errors.studentID}</p> : null}
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input type="text"
                           name="password"
                           onChange={formik.handleChange}
                           onBlur={formik.handleBlur}
                           value={formik.values.password}
                    />
                    {formik.touched.password && formik.errors.password ?
                        <p style={{color: 'red'}}>{formik.errors.password}</p> : null}
                </div>
                <div>
                    <button type="submit">Submit</button>
                </div>
            </form>

        </>
    )
}

export default Form