const ctgry = document.querySelector(".category");

const catorgy_url =
  "https://openapi.programming-hero.com/api/phero-tube/categories";

const loadCategory = async () => {
  try {
    const res = await fetch(catorgy_url);
    if (!res.ok) {
      throw new Error("something went wrong");
    }
    const data = await res.json();
    // console.log(data);

    return data;
  } catch (err) {
    console.log("Error: ", err);
  }
};

const displayCategoryName = async () => {
  const data = await loadCategory();
  // console.log(data["categories"]);
  // console.log(data);
  const dv = document.createElement("div");
  dv.classList.add("dynamic");
  dv.innerHTML = `<button class = "btn _selctall btn-secondary" id="btn_" onclick="categorical_videos(${[
    "",
  ]})">All</button>`;
  ctgry.appendChild(dv);

  data["categories"].forEach((item) => {
    const category_name = item["category"];

    const div = document.createElement("div");
    div.classList.add("dynamic");
    div.innerHTML = `<button class = "btn _selctall" id="btn_${item["category_id"]}" onclick="categorical_videos(${item["category_id"]})">${category_name}</button>`;
    ctgry.appendChild(div);
  });
  activeButton();
};

const activeButton = () => {
  ctgry.addEventListener("click", (e) => {
    if (e.target.classList.contains("_selctall")) {
      // console.log("clicked:", e.target.innerText);
      const all_category = document.querySelectorAll("._selctall");
      all_category.forEach((btn) => {
        // console.log(btn);
        btn.classList.remove("btn-secondary");
      });
      e.target.classList.add("btn-secondary");
    }
  });
};

// displayCategoryName();

//end display category section

// video section display
const get_time = (time) => {
  const hours = parseInt(time / 3600);
  time %= 3600;
  const min = parseInt(time / 60);
  return { hours, min };
};

const videoItem = document.querySelector(".videoContainer");

const showvides = (videos) => {
  videoItem.innerHTML = "";
  if (videos.length == 0) {
    const div = document.createElement("div");
    videoItem.classList.add("relative");
    div.classList.add(
      "w-full",
      "absolute",
      "items-center",
      "grid",
      "items-center"
    );
    div.innerHTML = `<img class ='col-span-1 flex m-auto' src="./assests/Icon.png" alt="" /> <h1 class="m-auto text-center  grid items-center mt-3 font-bold"> Oopps!! Sorry, There is no <br> <span class=''> content here! </span></h1>`;
    videoItem.append(div);
    console.log("hihi");
    return;
  }

  videos.forEach((e) => {
    // console.log(e);

    const author_pic = e["authors"][0]["profile_picture"];
    const author_name = e["authors"][0]["profile_name"];
    const isVerified = e["authors"][0]["verified"];
    const time = e["others"]["posted_date"];
    const { hours, min } = get_time(time);
    const thumbnail = e["thumbnail"];
    // console.log(e);

    const div = document.createElement("div");
    div.classList = "card bg-base-100  shadow-sm pb-3";
    div.innerHTML = `
<figure class="h-[200px] relative">
    <img
      src="${thumbnail}"
      class = "w-full h-full object-cover"
      alt="Shoes" />
      <p class= "absolute right-3 bottom-2 bg-black text-white text-[7px]"> ${
        time.length == 0 ? "" : hours + " hours " + min + " mintues ago "
      } </p>
  </figure>
  <div class="flex justify-start gap-5 pt-3">
  <div class=""> 
  <image src="${author_pic}" class="rounded-4xl h-8 w-8">
  </div>
  <div class=""> 
  <h1 class='font-bold '> ${e["title"]}</h1>
  <div class="flex items-center"> 
  <p class = "text-[15px] text-gray-600"> ${author_name}  </p> 
  <p class="w-5 ml-2"> ${
    isVerified ? '<img src="./assests/verified.png" class="" />' : ""
  }  </p>
  </div>
  <p class="text-[12px] text-gray-600"> ${e["others"]["views"]} views </p>
  </div>
    </div>
    <button class="btn" id="" onclick="loadDetails('${
      e["video_id"]
    }')"> details</button>
</div> `;
    videoItem.append(div);
  });
};

// sort video by views
let ok = false;

let cat_id = "";

const categorical_videos = async (id) => {
  cat_id = id;
  // console.log("now ", cat_id);

  try {
    console.log(id);
    if (id == undefined) {
      loadVideo();
      return;
    }

    const category_video = `https://openapi.programming-hero.com/api/phero-tube/category/${id}`;

    const res = await fetch(category_video);
    if (!res.ok) {
      throw new Error("somethign went wrong");
    }
    const data = await res.json();

    const { category } = data;

    if (ok) {
      category.sort((a, b) => {
        return parseFloat(b.others.views) - parseFloat(a.others.views);
      });
      for (i of category) console.log(i.others.views);
    }
    ok = false;

    showvides(category);
  } catch (err) {
    console.log("not found? ", err);
  }
};

displayCategoryName();

const loadVideo = async (title = "", flag = false) => {
  cat_id = "";
  if (flag) {
    const _selctall_btn = document.querySelectorAll("._selctall");
    _selctall_btn.forEach((btn) => {
      // console.log(btn);
      if (btn.classList.contains("btn-secondary")) {
        btn.classList.remove("btn-secondary");
      }
    });
    console.log("llll", _selctall_btn[0].classList);
    _selctall_btn[0].classList.add("btn-secondary");
  }

  // displayCategoryName();
  try {
    const res = await fetch(
      `https://openapi.programming-hero.com/api/phero-tube/videos?title=${title}`
    );
    if (!res.ok) throw new Error("Error:");
    const data = await res.json();
    const { videos } = data;
    // console.log(videos);

    if (ok) {
      videos.sort((a, b) => {
        return parseFloat(b.others.views) - parseFloat(a.others.views);
        // console.log(a.others.views, b.others.views);
      });

      // for (i of videos) console.log(parseFloat(i.others.views));
    }
    ok = false;

    showvides(videos);
  } catch (err) {
    console.log(err);
  }
};

const sort_views = document.querySelector(".sort_views");
sort_views.addEventListener("click", () => {
  ok = true;
  console.log(cat_id);

  if (cat_id.length == 0) {
    loadVideo();
  } else {
    categorical_videos(cat_id);
  }
});

const custom_model = document.getElementById("customModel");
const modal_desc = document.querySelector(".modal_desc");

const loadDetails = async (videoId) => {
  try {
    const url = `https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`;
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);

    console.log(data["video"]["thumbnail"]);
    modal_desc.innerHTML = `<img
      src="${data["video"]["thumbnail"]}"
      class = "m-auto" /> <p class="p-2 text-sm text-gray-500 mt-2"> ${data["video"]["description"]} </p>`;
    custom_model.showModal();
  } catch (err) {
    console.log(err);
  }
};

// search video section by title

const search_video = document.querySelector(".search_video");
let flag = false;
search_video.addEventListener("keyup", (e) => {
  // console.log(e.target.value);
  if (e.key === "Enter") {
    flag = true;
    loadVideo(e.target.value, (flag = true));
    flag = false;
  }
  // if(e.target.value=='' and )
});

//load category of video content
loadVideo();
