
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import api from "../api/axios";
import "../../public/stylesheets/Protected.css";

function ProtectedRoute(props) {
    const [auth, setAuth] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("reviewToken");

        if (!token) {
            setAuth(false);
            return;
        }

        api.get(props.route, {
            params: { token },
            skipToast: true
        })
        .then(() => setAuth(true))
        .catch(() => setAuth(false));

    }, [props.route]);

    if (auth === null) {
        return (
            <div className="auth-loading">
                <div className="loader"></div>
                <p>Verifying Access</p>
            </div>
        );
    }

    return auth ? <Outlet /> : <Navigate to={props.redirect} replace />;
}

export default ProtectedRoute;
