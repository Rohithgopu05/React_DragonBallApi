import axios from "axios";
export const getCharacter = async () => {
  try {
    const apiRes = await axios.get("http://localhost:8900/getcharacters");
    const apiResData = apiRes.data;
    console.log(apiResData);
    return apiResData;
  } catch (error) {
    console.log(`Error at getCharacterApi: ${JSON.stringify(error)}`);
  }
};
