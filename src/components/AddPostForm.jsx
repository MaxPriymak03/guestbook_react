import {useState} from "react";
import {createPost} from "../services/posts.js";
import '../App.css'
function AddPostForm ({onPosted}) {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);

    const sendPost = async (e) => {
        e.preventDefault();

        const response  = await createPost({
            author: name,
            text: message,
        });

        if (response.message === "success") {
            setName("")
            setMessage("")

            setSuccess(true);
            setTimeout(() => setSuccess(false), 10000);

            onPosted();
        } else {
            setError(true);
            setTimeout(() => setError(false), 10000);
        }
    }

    return (
        <>
            {success && (
                <div className="success alert alert-success">
                    Запись успешно сохранена!
                </div>
            )}

            { error && (
                <div className="danger alert alert-danger">
                    Ошибка при сохранении записи!
                </div>
            )}

            <div id="form">
                <form onSubmit={sendPost}>
                    <p>
                        <input
                            className="form-control"
                            type="text"
                            placeholder="Ваше имя"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <textarea
                            className="form-control"
                            placeholder="Ваш отзыв"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <input
                            type="submit"
                            className="btn btn-info"
                            value="Сохранить"
                        />
                    </p>
                </form>
            </div>
        </>
    )

}

export default AddPostForm;