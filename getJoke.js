export default async function getdata(apiUrl) {
  try {
    const response = await fetch(apiUrl);
    const data = await response.json();
    console.log(data)
    return data;
    
  } catch (err) {
    throw new Error(`Oops something went wrong: ${err}`);
  }
}