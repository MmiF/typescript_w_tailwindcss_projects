// Back home button
import backHomeBtn from "../../utils/backHomeBtn";
// type for env
import { env } from "../../env";
// create clean url params
const params = new URLSearchParams({
  page: "1",
  query: "",
  client_id: env.VITE_UNSPLASH_ACCESS_KEY,
});
// types
type ImgUrlType = {
  reqular: string;
  full: string;
};
interface APIImgType {
  alt_description: string | null;
  urls: ImgUrlType;
}
interface UnsplashSearchResponse {
  total: number;
  total_pages: number;
  results: APIImgType[];
}
// async function
async function getImgFromAPI(
  url: string,
): Promise<UnsplashSearchResponse | string> {
  try {
    const response = await fetch(url);
    console.log(url);
    if (!response.ok) {
      throw new Error(`HTTP Error, status: ${response.status}`);
    }
    const data: UnsplashSearchResponse = await response.json();
    console.log(data);
    return data;
  } catch (err) {
    const errorRes = err instanceof Error ? err.message : "Error...";
    console.log(errorRes);
    return errorRes;
  }
}
// main function (FC)
function imgEngine() {
  let imgRes: APIImgType[] = [];
  const formEl = document.querySelector("form") as HTMLFormElement;
  const searchResDiv = document.querySelector("#searchRes") as HTMLDivElement;
  const srchMoreBtnContainer = document.querySelector(
    ".search-more-btn",
  ) as HTMLDivElement;

  // get value of input and set it on params query key
  function handleForm(e: SubmitEvent) {
    e.preventDefault();

    while (searchResDiv.firstElementChild) {
      searchResDiv.firstElementChild.remove();
    }

    const target = e.target as HTMLFormElement;

    const formData = new FormData(target);
    let inputVal = formData.get("text") as string;
    params.set("query", inputVal);

    formEl.reset();

    if (params.get("query") === "") {
      return alert("please provide a value in input...");
    }
    getImgsArr();
  }
  // request API to get an Array of imgs
  async function getImgsArr() {
    const imgData = await getImgFromAPI(
      `https://api.unsplash.com/search/photos/?${params.toString()}`,
    );
    if (typeof imgData !== "string") {
      console.log(imgData.results);
      imgRes.push(...imgData.results);
    }
    displayImgs();
    imgRes = [];
  }
  // Display images on screen
  function displayImgs() {
    if (imgRes.length > 0) {
      imgRes.forEach((img) => {
        const divEl = document.createElement("div");
        const imgEl = document.createElement("img");
        console.log(img);
        imgEl.alt = img.alt_description ?? "Picsum image.";
        imgEl.src = img.urls.full;
        imgEl.classList.add("object-fit", "w-full", "h-full");
        divEl.append(imgEl);
        divEl.classList.add("w-130", "h-100");

        searchResDiv.append(divEl);
      });
    }
    displayShowMoreBtn();
  }
  // display show more button whenever we got imgs
  function displayShowMoreBtn() {
    if (
      imgRes.length > 0 &&
      srchMoreBtnContainer.classList.contains("hidden")
    ) {
      srchMoreBtnContainer.classList.remove("hidden");
    }
  }
  // Get more image button which increase page number
  function getMoreImg() {
    let page = Number(params.get("page"));
    params.set("page", String(++page));
    getImgsArr();
  }

  formEl.addEventListener("submit", handleForm);
  srchMoreBtnContainer.addEventListener("click", getMoreImg);
}

document.addEventListener("DOMContentLoaded", () => {
  backHomeBtn();
  imgEngine();
});
