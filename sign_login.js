
        // get element
        const loginEmailInput = document.querySelector("#login .login-form input[type='email']");
        const loginPasswordInput = document.querySelector("#login .login-form input[type='password']");
        const loginBtn = document.querySelector(".login-btn")

        const userNameInput = document.getElementById("user_name");
        const signupEmailInput = document.getElementById("signup_email");
        const signupPasswordInput = document.getElementById("signup_password");
        const signupRepeatInput = document.getElementById("signup_repeat");
        const nameInput = document.getElementById("Name");
        const signupImageInput = document.getElementById("imageInput");
        const signBtn = document.querySelector(".sign-btn");



        document.addEventListener("DOMContentLoaded", () => {
            document.querySelectorAll("ul.switcher li").forEach(li => {
                li.addEventListener("click", () => {
                    const tabId = li.getAttribute("data-tab");

                    // remove 'active' from all li
                    document.querySelectorAll("ul.switcher li").forEach(item => {
                        item.classList.remove("active");
                    });

                    // remove 'active' from all tab panes
                    document.querySelectorAll("div.tab-pane").forEach(tab => {
                        tab.classList.remove("active");
                    });

                    // add 'active' to clicked li
                    li.classList.add("active");

                    // add 'active' to target tab-pane
                    const target = document.getElementById(tabId);
                    if (target) target.classList.add("active");
                });
            });
        });


        // start api login
        // click on submit btn 
        if (loginBtn) {
    loginBtn.addEventListener("click", (e) => {
        e.preventDefault();
        login();
    });
}

if (signBtn) {
    signBtn.addEventListener("click", (e) => {
        e.preventDefault();
        sign();
        export_info()
    });
}
        // loginBtn.addEventListener("click", function (e) {
        //     e.preventDefault()
        //     login()
        // })
        // signBtn.addEventListener("click", function (e) {
        //     e.preventDefault()

        //     // match password 
        //     //if (document.querySelector("#signup_password").value === document.querySelector("#signup_repeat").value) {

        //     sign()
        //     //} else {
        //     //  alert("hjkhgjkkosmk")
        //     // }
        //     const user = JSON.parse(localStorage.getItem("user_info"));
            
        // console.log(JSON.parse(localStorage.getItem("user_info")))
        // })
        // login
        async function login() {
            try {

                const res = await axios.post(`https://tarmeezacademy.com/api/v1/login`, {

                    username: loginEmailInput.value,
                    password: loginPasswordInput.value
                })
                move(res.data.token)
                // save user info in local storage 
                window.localStorage.setItem("user_info", JSON.stringify(res.data.user))
                export_info()

            } catch (error) {
Swal.fire({
  icon: "error",
  title: "Oops...",
  text: `${error.response.data.message}`,
});
            }
        }
        // sign up
        async function sign() {
            try {
                const formData = new FormData();
                formData.append("username", userNameInput.value);
                formData.append("email", signupEmailInput.value);
                formData.append("password", signupPasswordInput.value);
                // formData.append("password_confirmation", signupRepeatInput.value);
                formData.append("name", nameInput.value);
                formData.append("image", signupImageInput.files[0]);
                const res = await axios.post(`https://tarmeezacademy.com/api/v1/register`, formData)
                console.log(res.data)
                // save user info to export item
                window.localStorage.setItem("user_info", JSON.stringify(res.data.user))
                export_info()
                move(res.data.token)
            } catch (error) {
               Swal.fire({
  icon: "error",
  title: "Oops...",
  text: `${error.response.data.message}`,
});

                console.log(error)
            }
        }
        // function to export user information
    export    function export_info() {
            const user = JSON.parse(localStorage.getItem("user_info"));
            console.log(user)
            if (localStorage.getItem("user_info")) return user
            
        }
        // movement function
        function move(token) {
            localStorage.setItem("token", token)
               window.location.href = "./index.html";
        }

        // move to the post page 
        if (localStorage.getItem("token")) {
            //    window.location.href = "./index.html";
        }
        // upload-box 
        const input = document.getElementById('imageInput');
        const previews = document.getElementById('previews');
        if (input && previews) {
        input.addEventListener('change', function () {
            const files = this.files[0];
            if (files.src  || files) {
                 previews.src = URL.createObjectURL(files);
                document.querySelector(".fa-camera-retro").style.top = 6 + "%"

                previews.style.display = "block";
            }
        });
        }