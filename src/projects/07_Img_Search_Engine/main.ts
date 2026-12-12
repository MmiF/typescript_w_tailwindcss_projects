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
// type LinkImgType = {
//   urls: {
//     regular: string;
//   };
// };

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
// main function
function imgEngine() {
  backHomeBtn();
  const imgRes: APIImgType[] = [];
  const formEl = document.querySelector("form") as HTMLFormElement;
  const searchResDiv = document.querySelector("#searchRes") as HTMLDivElement;
  const srchMoreBtnContainer =
    document.querySelector<HTMLDivElement>(".search-more-btn");

  // get value of input and set it on params query key
  function handleForm(e: SubmitEvent) {
    e.preventDefault();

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
  }
  function displayImgs() {
    const divEl = document.createElement("div");

    if (imgRes.length > 0) {
      imgRes.forEach((img) => {
        const imgEl = document.createElement("img");
        console.log(img);
        imgEl.alt = img.alt_description ?? "Picsum image.";
        imgEl.src = img.urls.full;
        divEl.append(imgEl);
      });
    }
    searchResDiv.append(divEl);
  }

  formEl.addEventListener("submit", handleForm);
}
imgEngine();
