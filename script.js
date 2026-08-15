/* =========================
   HIỆN / ẨN MẬT KHẨU
========================= */

function togglePassword(id, button) {

    const input = document.getElementById(id);

    if (input.type === "password") {

        input.type = "text";

        button.textContent = "🙈";

    } else {

        input.type = "password";

        button.textContent = "👁";

    }
}


/* =========================
   ĐĂNG KÝ
========================= */

const registerForm =
    document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const name =
                document.getElementById(
                    "registerName"
                ).value.trim();

            const email =
                document.getElementById(
                    "registerEmail"
                ).value.trim();

            const password =
                document.getElementById(
                    "registerPassword"
                ).value;

            const confirm =
                document.getElementById(
                    "confirmPassword"
                ).value;

            const message =
                document.getElementById(
                    "registerMessage"
                );


            if (password.length < 6) {

                message.textContent =
                    "Mật khẩu phải có ít nhất 6 ký tự.";

                return;
            }


            if (password !== confirm) {

                message.textContent =
                    "Mật khẩu xác nhận không trùng khớp.";

                return;
            }


            const users =
                JSON.parse(
                    localStorage.getItem(
                        "texgow_users"
                    )
                ) || [];


            const exists =
                users.find(
                    user =>
                        user.email === email
                );


            if (exists) {

                message.textContent =
                    "Email này đã được đăng ký.";

                return;
            }


            users.push({

                name: name,

                email: email,

                password: password

            });


            localStorage.setItem(
                "texgow_users",
                JSON.stringify(users)
            );


            message.textContent =
                "✓ Đăng ký thành công!";


            setTimeout(() => {

                window.location.href =
                    "login.html";

            }, 1000);

        }
    );
}


/* =========================
   ĐĂNG NHẬP
========================= */

const loginForm =
    document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const email =
                document.getElementById(
                    "loginEmail"
                ).value.trim();

            const password =
                document.getElementById(
                    "loginPassword"
                ).value;


            const message =
                document.getElementById(
                    "loginMessage"
                );


            const users =
                JSON.parse(
                    localStorage.getItem(
                        "texgow_users"
                    )
                ) || [];


            /* ADMIN DEMO */

            if (
                email === "admin@texgow.vn" &&
                password === "admin123"
            ) {

                localStorage.setItem(
                    "texgow_current_user",
                    JSON.stringify({
                        name: "Administrator",
                        email: email,
                        role: "admin"
                    })
                );

                message.textContent =
                    "✓ Đăng nhập thành công!";

                setTimeout(() => {

                    window.location.href =
                        "index.html";

                }, 800);

                return;
            }


            /* USER */

            const user =
                users.find(
                    item =>
                        item.email === email &&
                        item.password === password
                );


            if (!user) {

                message.textContent =
                    "Email hoặc mật khẩu không chính xác.";

                return;
            }


            localStorage.setItem(
                "texgow_current_user",
                JSON.stringify(user)
            );


            message.textContent =
                "✓ Đăng nhập thành công!";


            setTimeout(() => {

                window.location.href =
                    "index.html";

            }, 800);

        }
    );
}
