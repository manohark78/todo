import { useParams, useNavigate } from "react-router-dom";
import { createTodoApi, retrieveTodoApi, updateTodoApi } from "./api/TodoApiService";
import { useAuth } from "./security/AuthContext";
import { useEffect, useState } from "react";
import { Field, Formik, Form, ErrorMessage } from "formik";
import moment from "moment";



export default function TodoComponent() {

    const { id } = useParams();


    const [description, setDescription] = useState('');
    const [targetDate, setTargetDate] = useState('');


    const authContext = useAuth();

    const username = authContext.username;

    const navigate = useNavigate();

useEffect(() => {
    if (id != -1) {
        retrieveTodoApi(username, id)
            .then(response => {
                setDescription(response.data.description);
                setTargetDate(response.data.targetDate);
            })
            .catch(error => console.log(error));
    }
}, [id, username]);

        function onSubmit(values) {
            console.log(values)
            const todo = {
                id,
                username,
                description: values.description,
                targetDate: values.targetDate,
                completed : false
            }

            if (id == -1) {
            createTodoApi(username, todo)
            .then( response => navigate('/todos'))
            .catch(error => console.log(error));
            }
            else{
            updateTodoApi(username, id, todo)
            .then( response => navigate('/todos'))
            .catch(error => console.log(error));
            }
        }


        function validate(values) {
            let errors = {
                // description: "Enter a valid description",
                // targetDate: "Enter a valid date"
            }
            if (values.description.length<5) {
                errors.description = "Enter atleast 5 Characters "
            }
            if (values.targetDate == null || values.targetDate=='' || !moment(values.targetDate).isValid()) {
                errors.targetDate = "Enter a valid date"
            }
            console.log(values)
            return errors
        }

    return (
        <div className="container">
            <h1>Update your Todo</h1>
            <div>
                <Formik initialValues={{ description, targetDate }}
                    enableReinitialize={true}
                    onSubmit={onSubmit}
                    validate={validate}
                    validateOnChange={false}
                    validateOnBlur={false}>
                    {
                     (props) =>   (
                         <Form>
                             <ErrorMessage
                                 name="description"
                                 component="div"
                                 className="alert alert-warning"
                             />
                              <ErrorMessage
                                 name="targetDate"
                                 component="div"
                                 className="alert alert-warning"
                             />
                             <fieldset className="form-group">
                                 <label>Description</label>
                                 <Field className="form-control" type="text" name="description"/>
                             </fieldset>
                            <fieldset className="form-group" >
                                 <label>Target Date</label>
                                 <Field className="form-control" type="date" name="targetDate"/>
                             </fieldset>
                             <div>
                                 <button className="btn btn-success" type="submit"> Save</button>
                             </div>
                        </Form>
                        )
                    }
                </Formik>
             </div>
        </div>
    );
}