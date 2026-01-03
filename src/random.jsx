function Random() {
  let number = (Math.random() * 93 * 33) / 7 + 45;
  return <h1 style={{ color: "purple" }}>Random NUM: {Math.floor(number)}</h1>;
}
export default Random;
