        // if(!window.location.pathname.includes("scriptAcc.js")) {
        //   throw new Error("Skip this module:not scriptAcc")
        // }
        // export inforamtion
        // import { use } from "react";
        // import { use } from "react";
        // import { use } from "react";
        import { export_info } from "./sign_login.js"

        const user = export_info();
        // create Element to add inforamtion

        // add profile image in nav bar 
        document.querySelector(".NAV5 img").src = user.profile_image;
        // start logic of navbar
        // reload page when iclick on logo and fa house ic
         document.querySelector(".navbar-brand").addEventListener("click", () => {
            window.location.reload()
        })

        document.querySelector(".fa-house").addEventListener("click", () => {
            window.location.reload()
        })

        // go to profile page 
        document.querySelector(".fa-user").addEventListener("click", () => {
          localStorage.setItem("id", user.id) 
          window.location.href = "./accounts.html"
        })
                // go to users page
        document.querySelector(".NAV4").addEventListener("click", () => {
            window.location.href = "./users.html"
        })
        // end logic of navbar

        // get Element
        let cardsContainer = document.querySelector(".cards");
        let usersContainer = document.querySelector(".col-user");
        let area = document.querySelector(".post-textarea")
        // global var
        let globalName = null

        // check if the user_name of post blocked 
        function checkBlock(postitem) {
            let getBlockedPost = getBlockedusers()
            let result = getBlockedPost.some(el => el.userName === postitem.author.username)
            console.log(result)
            return result
        }



        // show the posts
        // get request 
        let count = 1
        let isLoading = true;
        let statePosts = false
        // get post when i open the page 
        async function getPoststart() { // حات اليوزر
          let res = await axios.get(`https://tarmeezacademy.com/api/v1/posts?limit=5&page=${count}`);
            for (let item of res.data.data) {
                if (checkBlock(item) === false) {
                    console.log(checkBlock(item))
                    // condition to add edit or delet or block btn
                    if (user.username.trim() === item.author.username.trim()) {
                        statePosts = true
                    } else statePosts = false
                    showPosts(item, statePosts)
                    showUsers(item)
                
                  }
            }

        }

        getPoststart()
        async function getResponse() {

            setTimeout(() => {
                window.addEventListener("scroll", async function () {
                    // true
                    if (isLoading) {
                        // if i in the bottom (scrollHeight) All height of the page
                        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 200) {
                            // to prevent repeat this condition whe i get in the end page 

                            isLoading = false
                            if (count < 100) {
                                count += 1

                                try {
                                    let res = await axios.get(`https://tarmeezacademy.com/api/v1/posts?limit=5&page=${count}`);
                                    // after request done you can repat the same process
                                    isLoading = true

                                    for (let i = 0; i < res.data.data.length; i++) {
                                        // check if the user in blovk list 
                                        if (await checkBlock(res.data.data[i]) === false) {
                                            // condition to add edit or delet or block btn
                                            if (user.username.trim() === res.data.data[i].author.username.trim()) {
                                                console.log("شرط ا ذدون")
                                                statePosts = true
                                            } else statePosts = false
                                            showPosts(res.data.data[i])
                                            showUsers(res.data.data[i])
                                        }

                                    }

                                }
                                catch (error) {
              catchError(error)
                                    
                                  console.log(error)
                                }

                            }
                        }
                    }

                })

            }, 100);

        }
        getResponse()


        // count of users
        let userCount = 0
        async function getResponseUsers() {
            if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight) {
                window.addEventListener("scroll", async function () {
                    if (count < 100) {
                        userCount += 1
                        try {
                            let res = await axios.get(`https://tarmeezacademy.com/api/v1/users?limit=50&page=${userCount}`);
                            console.log(res.data.data)
                        } catch (error) {
              catchError(error)
                          
                          console.log(error)
                        }
                    }
                })

            }
        }
        // create and show posts
        function showPosts(posts, state = false) {
            // card
            let card = document.createElement("div");
            card.innerHTML = `
<div class="card col-12 m-auto p-4 mb-4">
    <div class="head flex-wrap d-flex gap-10 align-items-center">
        <img src="${posts.author.profile_image}" alt="" width="50" height="50" class="rounded-circle me-2 "
              onerror="this.onerror=null; this.src='./images/453178253_471506465671661_2781666950760530985_n.png';"
>
<a href="./accounts.html" class="text-decoration-none flex-fill text-dark">
        <div class="name flex-grow-1 cursor-pointer">
            <h3>${posts.author.name}</h3>
            <div class="date">${posts.created_at}</div>
        </div> 
        </a>
        <div class="btn-container d-flex gap-3">
        <button type="button" class="btn btn-outline-secondary share">share</button>
    </div>
        </div>
    <div class="body mt-3">
        <h3 class="title">${posts.title || ''}</h3>
            <h5 class="cont mb-0">${posts.body || ""}</h5>
        
        <div class="con gap-3 text-center ">
            <img src="${posts.image || ""}" class=" w-100" alt="">
        </div>
    </div>
    <div class="comments mt-3">
        <h2><i class="fa-solid fa-comment" style="font-size:20px;"></i> ${posts.comments_count} Comments</h2>
    </div>
</div>`
            let head = card.querySelector(".head")
            // prevent open modal
            head.addEventListener("click", (e) => e.stopPropagation())
            // my post (edit-delete-share) them posts (block share)
            let btnContainer = card.querySelector(".btn-container")
            // if the post in my own 
            console.log(statePosts)
            if (statePosts) {
                let btnEdit = document.createElement("btn")
                btnEdit.className = "btn btn-outline-success edit"
                btnEdit.textContent = "Edit"
                btnContainer.appendChild(btnEdit)

                let btnDelete = document.createElement("btn")
                btnDelete.className = "btn btn-outline-danger delete"
                btnDelete.textContent = "Delete"
                btnContainer.appendChild(btnDelete)

                // if the post is a puplic post (not my own)
            } else if (!statePosts) {
                let btnblock = document.createElement("btn")
                btnblock.className = "btn btn-outline-danger band"
                btnblock.textContent = "block"
                btnContainer.appendChild(btnblock)
            }

            //------------------ share the post -------------------
            let share = card.querySelector(".share");
            share.addEventListener("click", (e) => {
                shareAllfunction(card, e)
            })
            // -------------------- edit -----------------------------
            let btnEdit = card.querySelector(".edit")
            if (btnEdit) {
                btnEdit.addEventListener('click', () => {
                    editAllfunction(card)
                })

            }
            // ------------------- block ----------------------------------
            let block = document.querySelectorAll(".band")
            if (block) {
                block.forEach(elem => elem.onclick = () => {
                    console.log("blocked")
                    let imgBlock = card.querySelector(" .head img")
                    //  console.log(elem.closest(".card").parentElement.getAttribute("data-user"))
                    blockUser(elem.closest(".card").parentElement.getAttribute("data-user"), imgBlock.src)
                    // delete the post i haved block it
                    let allCard = document.querySelectorAll(".card")
                    let getBlocked = getBlockedusers()
                    let is
                    // numbet of tru (to delteall card og user i blocked it )

                    // loop on all cards
                    allCard.forEach(el => {
                        // get the elemnt his user in blovked list (we add it in prevous btn)
                        getBlocked.some(ele => {
                            // condition
                            is = ele.userName === el.parentElement.getAttribute("data-user")
                        })

                        // var ti check the modal of block list once upon 
                        let check = true
                        if (is) {
                            let parent = el
                            // deelet eleuserName from [getBlocked] to prevent deltete all element
                            console.log(el.remove()) // المفروض ان الحظر اشتغل 
                            parent.innerHTML = `
  <h1 class= "">user blocked </h1>
  <h3>go to block list</h3>`
                            check = false
                            return
                        }
                        setTimeout(async () => {
                            window.location.reload()

                        }, 1000);
                    })
                })
            }

            // -------------------- delete -----------------------------
            let btnDelete = card.querySelectorAll(".delete")
            if (btnDelete) {
                btnDelete.forEach(elem => elem.onclick = async (e) => {
                    let deltetId = elem.closest(".card").parentElement.getAttribute("data-number")
                    console.log(deltetId)
                await    DeletePost(deltetId)

                    // setTimeout(() => {
                    //     window.location.reload()
                    // }, 800);
                })

            }


            // -------------------- go to account --------------------
            // click on   
            let nameAcc = card.querySelector(".name")
            nameAcc.onclick = () => {
                goToAccount(card)
            }

            // to get id for all card
            card.setAttribute("data-number", posts.id)
            card.setAttribute("data-user", posts.author.username)
            card.setAttribute("data-user-id", posts.author.id)

            if (state) {
                cardsContainer.prepend(card);
            } else if (cardsContainer) cardsContainer.appendChild(card);

            // to show comment modal
            card.addEventListener("click", async () => {
                document.querySelector(".comments-container").innerHTML = ""
                // cardsContainer.innerHTML = ""
                let id = card.getAttribute("data-number")
                let res = await axios.get(`https://tarmeezacademy.com/api/v1/posts/${id}`)
                let response = res.data.data

                elementModal(response, ".modal-comments")
                showComment(response, id)
            })
        }

        //  go to the account page 
        function goToAccount(card, ) {
            let posterId = card.getAttribute("data-user-id")
            // dave id in local storage
            localStorage.setItem("id", posterId)
            // change href
            window.location.href = "./accounts.html"
        }
        // go to account when ic clock on user
        function goToAccountUser(card) {
          card.addEventListener("click", () => {
            const posterId = card.getAttribute("id");
        // ssave id in local storage
            localStorage.setItem("id", posterId)
            console.log(posterId);
          })
        }

        // start block systym

        // get usres block
        function getBlockedusers() {
            return JSON.parse(localStorage.getItem("Blockedusers")) || []
        }
        // save user block
        function saveBlockedusers(users) {
            localStorage.setItem("Blockedusers", JSON.stringify(users))
        }
        // add user i will block it 
        function blockUser(userName, image) {
            let blocked = getBlockedusers()
            blocked.push({ userName, image })
            saveBlockedusers(blocked)
        }

        // end  block systym

        // get title and body and image  and text area value to show it in share and edit
        function getAlotElement(card, typeModal) {
            const title = card.querySelector(".title")?.textContent || '';
            const cont = card.querySelector(".cont")?.textContent || '';
            // املأ textarea بالمحتوى
            const postTextInput = document.querySelector(`${typeModal} .post-textarea`);
            postTextInput.value = title + "\n" + "\n" + cont;
            return postTextInput.value
        }
        // blob file functios use it in share and EDIT
        async function blobFile(fd, src) {
            const response = await fetch(src);
            const blob = await response.blob();
            const file = new File([blob], "shared_image.jpg", { type: blob.type });
            fd.append("image", file);
            return fd
        }
        // edit element of madal comment (create element) and edit modal
        function elementModal(response, typeModal) {
            console.log(response)
            // openModal comments
            let modalComment = document.querySelector(".modal-comments")
            modalComment.classList.add("active")
            // namre of the owner of the post will sho in header's tag
            querySelect(response, typeModal)
        }

        function querySelect(response, typeModal) {
            console.log(typeModal)
            if (document.querySelector(`${typeModal} .owner-post`)) document.querySelector(`${typeModal} .owner-post`).textContent = `${response.author.name}'s Post`
            // profile_image of the owner of the post
            document.querySelector(`${typeModal} .avatar img `).src = response.author.profile_image
            // لما الصورة الأصلية تفشل في التحميل
            if (document.querySelector(`${typeModal} .avatar img `)) {
                document.querySelector(`${typeModal} .avatar img `).onerror = function () {
                    this.src = "./images/453178253_471506465671661_2781666950760530985_n.png";
                }
            }
            // namre of the owner of the post next to avatar
            document.querySelector(`${typeModal} .name-owner`).textContent = `${response.author.name}`
            // title of the post 
            if (document.querySelector(`${typeModal} .title-modal-comment`)) document.querySelector(`${typeModal} .title-modal-comment`).textContent = `${response.title || ''}`
            // body of the post
            if (document.querySelector(`${typeModal} .body-modal-comment`)) document.querySelector(`${typeModal} .body-modal-comment`).textContent = `${response.body || ''}`
            // check if the user have image post
            if (response.image && document.querySelector(`${typeModal} .img-modal-comment`)) {
                // image of the post
                document.querySelector(`${typeModal} .img-modal-comment`).src = `${response.image || ''}`

            }
        }
        // show comment (UI)
        function showComment(response, id) {
            let commentsContainer = document.querySelector(".comments-container")

            // loop to create comment 
            if (response.comments.length > 0) {
                // check if no comment is exist
                if (document.querySelector(".emtpy-comment")) document.querySelector(".emtpy-comment").remove()
                // add comments
                for (let i = 0; i < response.comments.length; i++) {
                    let item = response.comments[i]
                    let comment = document.createElement("div")
                    comment.innerHTML = `
    <div class=" pt-3 pb-2 comment d-flex justify-content-center ">
    <img src=${item.author.profile_image}
    alt=""
      onerror="this.onerror=null; this.src='./images/453178253_471506465671661_2781666950760530985_n.png';"
    style="margin-righ    t: 10px; width: 38px; height: 38px; border-radius: 50%; margin-right: 10px;">
    <div class="tag">
    <div class="name-comment">${item.author.name}</div>
    <div class="body-comment">${item.body}
    </div>
    </div>
</div>`
                    commentsContainer.appendChild(comment)
                }
            } else if (response.comments.length === 0) {
                let div = document.createElement("div")
                div.className = "emtpy-comment"
                div.innerHTML = `No Commetn To Show`
                commentsContainer.innerHTML = ``
                commentsContainer.appendChild(div)
            }
            //  x btn to close module 
            let close = document.querySelector(".close-btn-comment")
            close.addEventListener("click", () => document.querySelector(".modal-comments").classList.remove("active"))
            addComment(id)
        }

        function addComment(id) {
            // add to create input to create comment
            UiComment(id)
            document.querySelector(".icon-send").addEventListener("click", () => {
                checkEmptycomment(id)
            })
            // send commeent when i press enter 
            const input = document.querySelector(".body-comment-owner");
            input.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    checkEmptycomment(id)
                }
            });

        }
        // when i add comment in emty post delet (emtpy-comment)
        async function checkEmptycomment(id) {
            await getCommentRequest(id);

            let emtpy = document.querySelector(".emtpy-comment")
            if (emtpy) emtpy.innerHTML = ""
            document.querySelector(".body-comment-owner").value = ""
        }

        function UiComment() {
            let div = document.createElement("div")

            document.querySelector(".add-comment-to-post").innerHTML = `                                       
      <div class="add-comment">
              <img src=${user.profile_image}
                                                    alt=""
                                                    onerror="this.onerror=null; this.src='./images/453178253_471506465671661_2781666950760530985_n.png';">
                                                  <textarea class="body-comment-owner" type="text" placeholder= "Answer as ${user.name}"> </textarea>
                                                <i class="fa-solid fa-paper-plane icon-send"></i>
                                            </div>
`
            document.querySelector(".post-content").appendChild(div);
        }
        // get request axios to add comment
        async function getCommentRequest(id) {

            try {
                let config = {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                }
                let details = {
                    body: document.querySelector(".body-comment-owner").value,
                }
                let res = await axios.post(`https://tarmeezacademy.com/api/v1/posts/${id}/comments`, details, config)
                let response = res.data.data
                let div = document.createElement("div")

                div.innerHTML = `
    <div class=" pt-3 pb-2 comment d-flex justify-content-center ">
    <img src=${user.profile_image}
    alt=""
      onerror="this.onerror=null; this.src='./images/453178253_471506465671661_2781666950760530985_n.png';"
    style="margin-righ    t: 10px; width: 38px; height: 38px; border-radius: 50%; margin-right: 10px;">
    <div class="tag">
    <div class="name-comment">${user.name}</div>
    <div class="body-comment">${response.body}
    </div>
    </div>
</div>`
                document.querySelector(".comments-container").appendChild(div)
            } catch (error) {
              catchError(error)
             
              console.log(error)
            }
        }

        // number of check is attr of Element reapeting
        let number = 0
        function showUsers(userData) {
            const user = document.createElement("div");
            user.className = "user ";
            user.setAttribute("id", userData.author.id )
          const link = document.createElement("a");
            link.href = "./accounts.html";
            link.className = "text-decoration-none user d-flex gap-3 align-items-center pb-3 mb-3 border-bottom";
            
            user.appendChild(link);

            const img = document.createElement("img");
            img.src = userData.author.profile_image;
            img.alt = "";
            img.style.width = "50px";
            img.style.height = "50px";
            img.style.borderRadius = "50%";
            // لما الصورة الأصلية تفشل في التحميل
            img.onerror = function () {
                this.src = "./images/453178253_471506465671661_2781666950760530985_n.png";
            };

            // الاسم
            const h4 = document.createElement("h4");

            h4.style.fontSize = "clamp(1rem, 1.6vw, 2rem)";
            h4.style.color = "#aa40cc";
            h4.innerText = userData.author.name;

            // ضيف حدث النجاح
            img.onload = function () {
                // الصورة اتحملت → ضيف الصورة والاسم
                link.appendChild(img);
                link.appendChild(h4);
                usersContainer.appendChild(user);
            }

            // go to user account when i click on user
            goToAccountUser(user);

            // prevent reapeting users

            // the true code is underneath this comment
        }

        // create post
        async function createPosts() {
            if (localStorage.getItem("token")) {
                let config = {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                }
                // span feeling

                let spanFeeling = document.querySelector(".feeling-tag span")

                try {
                    const formData = new FormData();
                    if (spanFeeling) formData.append("title", spanFeeling.textContent);
                    if (area.value) formData.append("body", area.value);
                    if (document.getElementById('imageInput').files[0]) {
                        formData.append("image", document.getElementById('imageInput').files[0])
                    };
                    let res = await axios.post(`https://tarmeezacademy.com/api/v1/posts`, formData, config)
                    console.log(res.data.data)
                    showPosts(res.data.data, true)
                    // getResponse()

                } catch (error) {
              catchError(error)
             
                  console.log(error)
                }
            }
        }
        let imagePost = document.getElementById("imageInput")
        let media_btn = document.querySelector(".post-btn")
        if (media_btn) media_btn.onclick = () => console.log(imagePost.files)


        let btnPost = document.querySelector(".post-btn")
        if (btnPost) {
            btnPost.onclick = () => {
                statePosts = true
                // لو فيه توكن نرسل للـ API، وإلا ننشئ محليأً
                if (localStorage.getItem("token")) createPosts();
                else createPost();
            }
        }



        // post 
        document.addEventListener("DOMContentLoaded", () => {
            // فتح النافذة
            if (document.querySelector(".trigger-input")) document.querySelector(".trigger-input").addEventListener("click", openPostModal);

            // الأزرار الرئيسية
            document.querySelectorAll(".trigger-btn").forEach(btn => {
                btn.addEventListener("click", openPostModal);
            });

            // كتابة نص البوست
            const postText = document.querySelectorAll("#postText");
            postText.forEach(el => el.addEventListener("input", checkPostButton));

            // زر إضافة صورة
            if (document.querySelector("#addMediaBtn")) document.querySelector("#addMediaBtn").addEventListener("click", () => { document.querySelector("#imageInput").click() })
            // عند رفع صورة
            document.querySelectorAll("#imageInput").forEach(el => el.addEventListener("change", handleImageUpload))

            // زر إضافة شعور
            document.querySelectorAll("#addFeelingBtn").forEach(el => el.addEventListener("click", openFeelingModal))

            // البحث عن شعور
            document.querySelectorAll("#feelingSearch").forEach(el => el.addEventListener("input", filterFeelings))

            // زر النشر
            document.querySelectorAll("#postButton").forEach(el => el.addEventListener("click", createPost));
        });
        // when i click on X mark  
        document.querySelectorAll(".close-btn").forEach(el => el.addEventListener("click", closePostModal))

        // remove active when user back 
        document.querySelectorAll(".back-btn").forEach(el => el.addEventListener("click", closeFeelingModal))

        // open feeling modal when i clcik on trigger fell btn
        document.querySelectorAll(".trigger-feeling").forEach(el => el.addEventListener("click", openFeelingModal))


        let uploadedImages = [];
        let posts = [];
        let selectedFeeling = null;

        const feelings = [
            { emoji: '😊', text: 'أنا أشعر بالسعادة' },
            { emoji: '🍳', text: 'أنا أشعر اني مبضون' },
            { emoji: '😍', text: 'أنا أشعر بالحب' },
            { emoji: '😎', text: 'أنا أشعر بالروعة' },
            { emoji: '😢', text: 'أنا أشعر بالحزن' },
            { emoji: '😴', text: 'أنا أشعر بالنعاس' },
            { emoji: '🤔', text: 'أنا أشعر بالتفكير العميق' },
            { emoji: '😡', text: 'أنا أشعر بالغضب' },
            { emoji: '🤗', text: 'أنا أشعر بالامتنان' },
            { emoji: '🥳', text: 'أنا أشعر بالاحتفال' },
            { emoji: '😌', text: 'أنا أشعر بالاسترخاء' },
            { emoji: '🤩', text: 'أنا أشعر بالانبهار' },
            { emoji: '😋', text: 'أنا أشعر بالجوع' },
            { emoji: '🥰', text: 'أنا أشعر بالمحبة' },
            { emoji: '😇', text: 'أنا أشعر بالالبركة' },
            { emoji: '🤪', text: 'أنا أشعر بالجنون' },
            { emoji: '😅', text: 'أنا أشعر بالإحراج' },
            { emoji: '💪', text: 'أنا أشعر بالقوة' },
            { emoji: '🎉', text: 'أنا أشعر بالحماس' },
            { emoji: '✨', text: 'أنا أشعر بالتميز' },
            { emoji: '🔥', text: 'أنا أشعر بالحماس الشديد' },
            { emoji: '😔', text: 'أنا أشعر بالوحدة' },
            { emoji: '😩', text: 'أنا أشعر بالتعب' },
            { emoji: '😬', text: 'أنا أشعر بالقلق' },
            { emoji: '😐', text: 'أنا أشعر بالملل' },
            { emoji: '🤒', text: 'أنا أشعر بالمرض' },
            { emoji: '😏', text: 'أنا أشعر بالثقة' },
            { emoji: '🤯', text: 'أنا أشعر بالدهشة' },
            { emoji: '😭', text: 'أنا أشعر بالكآبة' },
            { emoji: '🤤', text: 'أنا أشعر بالجوع الشديد' },
            { emoji: '🤓', text: 'أنا أشعر بالتركيز' },
            { emoji: '😇', text: 'أنا أشعر بالصفاء الداخلي' },
            { emoji: '😤', text: 'أنا أشعر بالإصرار' },
            { emoji: '🍕', text: 'أنا أشعر بالفخر' },
            { emoji: '🤝', text: 'أنا أشعر بالدعم' },
            { emoji: '🥺', text: 'أنا أشعر بالحنين' },
            { emoji: '🤫', text: 'أنا أشعر بالهدوء' },
            { emoji: '🤍', text: 'أنا أشعر بالسلام' }
        ];

        // فتح و غلق المودال
        function openPostModal() {
            document.getElementById('postModal').classList.add('active');
        }
        function closePostModal() {
            document.getElementById('postModal').classList.remove('active');
        }
        function openFeelingModal() {
            document.getElementById('feelingModal').classList.add('active');
            displayFeelings(feelings);
        }
        function closeFeelingModal() {
            document.getElementById('feelingModal').classList.remove('active');
        }

        // make the name and image dynamic 
        let avatar = document.querySelectorAll(".avatar img")
        avatar.forEach(el => {
            el.src = user.profile_image
            // لما الصورة الأصلية تفشل في التحميل
            el.onerror = function () {
                this.src = "./images/453178253_471506465671661_2781666950760530985_n.png";
            };
        })
        // place holder in modal 
        const textarea = document.querySelector(".post-textarea");
        if (textarea) textarea.placeholder = `Write Your Thoughts ${user.name}`

        // name-owner
        if (document.querySelector(".name-owner")) document.querySelector(".name-owner").textContent = user.name
        // avatar.src = user.profile_image
        // عرض المشاعر
        function displayFeelings(list) {
            const feelingList = document.getElementById('feelingList');
            feelingList.innerHTML = "";

            list.forEach(feeling => {
                const div = document.createElement("div");
                div.classList.add("feeling-item");
                div.innerHTML = `
      <span class="feeling-emoji">${feeling.emoji}</span>
      <span class="feeling-text">${feeling.text}</span>
    `;
                div.addEventListener("click", () => selectFeeling(feeling.emoji, feeling.text));
                feelingList.appendChild(div);
            });
        }

        // فلترة المشاعر
        function filterFeelings() {
            const search = document.getElementById('feelingSearch').value.toLowerCase();
            const filtered = feelings.filter(f => f.text.toLowerCase().includes(search));
            displayFeelings(filtered);
        }

        // اختيار شعور
        function selectFeeling(emoji, text) {
            selectedFeeling = { emoji, text };
            document.querySelectorAll('#feelingDisplay').forEach(el => el.innerHTML = `
    <div class="feeling-tag">
      <span>${emoji} ${text}</span>
      <button id="removeFeelingBtn">×</button>
    </div>
  `);
            document.querySelectorAll("#removeFeelingBtn").forEach(el => el.addEventListener("click", removeFeeling));
            closeFeelingModal();
            checkPostButton();
        }

        function removeFeeling() {
            selectedFeeling = null;
            document.getElementById('feelingDisplay').innerHTML = '';
            checkPostButton();
        }

        // رفع الصور
        function handleImageUpload(e) {
            const files = Array.from(e.target.files);

            files.forEach(file => {
                if (uploadedImages.length >= 4) {
                    alert('يمكنك إضافة 4 صور كحد أقصى');
                    return;
                }

                const reader = new FileReader();
                reader.onload = function (event) {
                    uploadedImages.push(event.target.result);
                    displayImages();
                    checkPostButton();
                };
                reader.readAsDataURL(file);
            });
        }

        // عرض الصور
        function displayImages() {
            const mediaPreview = document.getElementById('mediaPreview');
            const imageGrid = document.getElementById('imageGrid');

            if (uploadedImages.length === 0) {
                mediaPreview.classList.remove('active');
                imageGrid.innerHTML = "";
                return;
            }

            mediaPreview.classList.add('active');
            imageGrid.className = 'image-grid';

            if (uploadedImages.length === 1) {
                imageGrid.classList.add('single');
            } else if (uploadedImages.length === 2) {
                imageGrid.classList.add('double');
            } else {
                imageGrid.classList.add('multiple');
            }

            imageGrid.innerHTML = "";
            uploadedImages.forEach((img, index) => {
                const div = document.createElement("div");
                div.classList.add("image-item");
                // لما الصورة الأصلية تفشل في التحميل

                const btn = document.createElement("button");
                btn.classList.add("remove-image");

                btn.textContent = "×";
                btn.addEventListener("click", () => removeImage(index));

                const image = document.createElement("img");
                image.src = img;
                image.alt = `صورة ${index + 1}`;

                div.appendChild(btn);
                div.appendChild(image);
                imageGrid.appendChild(div);
            });
        }
        console.log(user)
        function removeImage(index) {
            uploadedImages.splice(index, 1);
            displayImages();
            checkPostButton();
        }
        // image grid function(to creade content of image item)

        // التحقق من زر النشر
        function checkPostButton() {
            // نفتح حالة الزر لو فيه نص او صور او شعور مختار
            const postButton = document.getElementById('postButton');
            const textVal = (area && area.value) ? area.value.trim() : "";
            postButton.disabled = (textVal === '' && uploadedImages.length === 0 && !selectedFeeling);
        }

        // إنشاء بوست
        function createPost() {
            const postText = document.getElementById('postText').value.trim();

            if (postText === '' && uploadedImages.length === 0 && !selectedFeeling) {
                return;
            }

            const post = {
                id: Date.now(),
                text: postText,
                images: [...uploadedImages],
                feeling: selectedFeeling ? { ...selectedFeeling } : null,
                timestamp: new Date()
            };

            posts.unshift(post);
            clearPost();
            closePostModal();
        }

        // عرض البوستات

        // add name of the owner of post

        if (document.querySelector(".trigger-input")) document.querySelector(".trigger-input").textContent = `    What Do You Want To Say ${(user.name).slice(0, 1).toUpperCase() + (user.name).slice(1)}`
        // الوقت

        // تنظيف بعد النشر
        function clearPost() {
            document.getElementById('postText').value = '';
            uploadedImages = [];
            selectedFeeling = null;
            document.getElementById('feelingDisplay').innerHTML = '';
            displayImages();
            checkPostButton();
        }
        // share function
        function shareAllfunction(card, e) {
            e.stopPropagation();
            const img = card.querySelector(".con img");
            // فتح مودال النشر
            openPostModal();
            let postBody = getAlotElement(card, ".modal-overlay")
            // مسح الصور القديمة
            uploadedImages = [];

            if (img && img.src) {
                uploadedImages.push(img.src);
            }

            displayImages(); // عرض الصورة في المودال
            checkPostButton(); // تفعيل زر النشر لو فيه محتوى
            // غيّر نص الزر لـ Share Post
            const postButton = document.getElementById('postButton');
            postButton.textContent = "Share Post";

            // إزالة أي أحداث سابقة من الزر
            const newPostButton = postButton.cloneNode(true);
            postButton.parentNode.replaceChild(newPostButton, postButton);

            newPostButton.addEventListener("click", async () => {
                // إنشاء فورم جديد
                const formData = new FormData();
                formData.append("body", postBody);

                if (uploadedImages.length > 0) {
                    try {
                        await blobFile(formData, uploadedImages[0])

                    } catch (err) {
              catchError(error)
      
                      console.log("Error converting image:", err);
                    }
                }

                const config = {
                    headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` }
                };

                try {
                    let res = await axios.post(`https://tarmeezacademy.com/api/v1/posts`, formData, config);
                    console.log("Shared post:", res.data.data);
                    showPosts(res.data.data, true);
                    closePostModal();
                    clearPost();
                } catch (err) {
              catchError(error)
      
                  console.log(err.response?.data || err);
                }
            });


        }
        // edit function
        function editAllfunction(card) {
            let imageSrc = null
            let modalEdit = document.querySelector(".modal-overlay-edit ")
            modalEdit.classList.add("active")
            // close Edit modal
            if (document.querySelector(".edit .close-btn")) {
                document.querySelector(".edit .close-btn")
                    .addEventListener("click", () => modalEdit.classList.remove("active"))
            }

            //  feeling part (disabled feeling)
            document.querySelector(".edit #addFeelingBtn")
                .addEventListener("click", () => {
                    // feeling item
                    document.querySelectorAll(" .feeling-item")
                        .forEach(el => el.addEventListener("click", (e) => {
                            // btnig span and imoje
                            console.log(e.target)
                            selectFeeling(e.target.children[0].textContent, e.target.children[1].textContent)
                            // remove feeling
                            document.querySelector(".edit #removeFeelingBtn").addEventListener("click", () => document.querySelector(".edit #feelingDisplay").textContent = "")
                        }))
                })

            const img = card.querySelectorAll(" img");
            getAlotElement(card, ".edit")




            uploadedImages = [];

            if (img) {
                img.forEach(el => uploadedImages.push(el.src));
            }
            let media_preview = document.querySelector(".edit .media-preview")
            media_preview.classList.add("active")
            let imageGrid = document.querySelector(".edit .image-grid")
            const div = document.createElement("div");
            div.classList.add("image-item");
            // لما الصورة الأصلية تفشل في التحميل
            const btn = document.createElement("button");
            btn.classList.add("remove-image");
            btn.textContent = "×";

            const image = document.createElement("img");
            image.src = uploadedImages[1];

            div.appendChild(btn);
            div.appendChild(image);
            imageGrid.appendChild(div);


            // to open select picture
            document.querySelector(".edit #addMediaBtn").addEventListener("click", () => { document.querySelector(".edit #imageInput").click() })
            // displayImages
            document.querySelector(".edit #imageInput").addEventListener("change", handleImageUpload)

            // get image file 

            document.querySelector(".edit #imageInput").addEventListener("change", (e) => {
                console.log(e.target.files[e.target.files.length - 1])
                console.log(e.target.files)
                const image1 = document.createElement("img");
                const btn1 = document.createElement("button");
                btn.classList.add("remove-image");

                btn.textContent = "×";
                btn.addEventListener("click", () => removeImage(index));
                imageSrc = URL.createObjectURL(e.target.files[e.target.files.length - 1])
                image.src = imageSrc;
                console.log(uploadedImages)
                div.appendChild(btn1);
                div.appendChild(image1);
                imageGrid.appendChild(div);

            })


            btn.addEventListener("click", () => imageGrid.textContent = "");
            let imgUrl = document.querySelector(".edit #imageInput")
            imgUrl.addEventListener("change", handleImageUpload)
            console.log(imgUrl)
            displayImages(); // عرض الصورة في المودال
            checkPostButton(); // تفعيل زر النشر لو فيه محتوى
            // غيّر نص الزر لـ Share Post
            const postButton = document.querySelector(".post-btn-edit");
            postButton.textContent = "Edit Post";
            postButton.disabled = false

            // إزالة أي أحداث سابقة من الزر
            const newPostButton = postButton.cloneNode(true);
            postButton.parentNode.replaceChild(newPostButton, postButton);
            newPostButton.addEventListener("click", async () => {
                // إنشاء فورم جديد
                const formData = new FormData();
                formData.append("body", document.querySelector(".edit .post-textarea").value);
                console.log(document.querySelector(".edit .post-textarea").value)
                // البوست مش بينتشر (انت لسه معلمتش حاجه لانو متنشرش)
                try {
                    blobFile(formData, imageSrc)

                } catch (err) {
                    console.log("Error converting image:", err);
              catchError(error)
      
                  }
                // make data to resoponse
                let imageFile = document.querySelector(".edit #imageInput").files[0]
                const config = {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem("token")}`,
                        "Content-Type": "multipart/form-data"

                    }
                };

                try {
                    let putId = card.getAttribute("data-number")
                    let res = await axios.post(`https://tarmeezacademy.com/api/v1/posts/${putId}`, (() => {
                        const formData1 = new FormData()
                        //title  
                        let spanFeeling = document.querySelector(" .edit .feeling-tag span")
                        if (spanFeeling) formData1.append("title", spanFeeling.textContent)
                        // body
                        let bodyVal = document.querySelector(".edit .post-textarea").value
                        if (bodyVal) formData1.append("body", bodyVal)
                        // _method  
                        formData1.append("_method", "put")
                        // image
                        if (imageFile) formData1.append("image", imageFile)
                        return formData1
                    })(), config);

                    console.log("EDIT", res.data.data);
                    showPosts(res.data.data, true);
                    closePostModal();
                    clearPost();
                } catch (err) {
                    console.log(err.response?.data || err);
              catchError(error)
      
                  }
            });

let closeEdit = document.querySelector(".close-btn-edit")
if (closeEdit) {
    closeEdit.addEventListener("click", () =>
         { modalEdit.classList.remove("active")
         })
        }
        
        }
        // deltete post function  

        async function DeletePost(DeleteId) {
            try {

                let config = {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                }
                let res = await axios.delete(`https://tarmeezacademy.com/api/v1/posts/${DeleteId}`, config)
                console.log("Deleted post:", res.data.data);
            } catch (error) {
              catchError(error)
            }
        }

        // log out function
        let logout = document.querySelector(".NAV6") 
        logout.addEventListener("click", () => {
            localStorage.removeItem("token")
            window.location.href = "./signup_login.html"
        })
        // function to catch error
        function catchError(error) {
          if (error.code === 'ECONNABORTED') {
      // 🕐 بطء الإنترنت (timeout)
      Swal.fire({
        title: "Connection Timeout",
        text: `${error.message || 'The request took too long - please try again later.'}`,
        icon: "warning"
      });
    } 
    else if (!error.response) {
      // 🔴 الإنترنت مفصول أو السيرفر مش متاح
      Swal.fire({
        title: "No Internet Connection",
        text: `${error.message || 'Please check your internet connection and try again.'}`,
        icon: "warning"
      });
    } 
    else {
      // ⚫ خطأ فعلي من السيرفر (400, 404, 500...)
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `${error.response.data.message || 'An error occurred while deleting the post.'}`,
      });
    }
        }