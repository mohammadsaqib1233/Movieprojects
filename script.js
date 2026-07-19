  var search = document.getElementById("search");
        var card = document.getElementById("card");
        var box = document.getElementById("box");



        const APIURL =
            "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1";
        // most popular 
        const IMGPATH = "https://image.tmdb.org/t/p/w1280";
        const SEARCHAPI =
            "https://api.themoviedb.org/3/search/movie?&api_key=04c35731a5ee918f014970082a0088b1&query=";
        // search popular 


        const movieApp = async (api) => {

            const res = await fetch(api);
            const data = await res.json();

            const dta = data.results;

            showData(dta)

        }

        function showData(show) {

            card.innerHTML = "";

            show.forEach((item) => {
                console.log(item);

                //         const disply = `<div class="box" id="box">
                //     <img src="" alt="">
                //     <div class="overly">
                //         <p>${}</p>
                //     </div>
                // </div>`;



                const box = document.createElement("div");
                card.classList.add("box");

                box.innerHTML = `<img src="${IMGPATH + item.poster_path}" alt="">
                <div class="overly">
                    <p></p>
                    </div>`

                card.appendChild(box);
            })

        }

        search.addEventListener("input", function (e) {
            const a = e.target.value;
            if (a !== "") {
                movieApp(SEARCHAPI + a)

            } else {
                movieApp(APIURL)
            }
        })

        movieApp(APIURL);
