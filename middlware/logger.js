const Logger = (req, res, next) => {
  let Method = req.method;
  let Url = req.url;
  console.log(`request came to ${Url} and method is ${Method}`);

  next();
};

module.exports = Logger;
