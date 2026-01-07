const backendDomin = "http://localhost:5000";


const FrontendApi = {

    register: {
        url: `${backendDomin}/api/register`,
        method: "POST",
    },

     login: {
        url: `${backendDomin}/api/login`,
        method: "POST",
    }

};

export default FrontendApi; 