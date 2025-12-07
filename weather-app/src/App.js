import './App.css';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';
import axios from 'axios';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import 'moment/min/locales';

moment.locale("ar");

const theme = createTheme({
  typography: {
    fontFamily: 'Alexandria, Arial, sans-serif',
  },
});

let cancelAxios = null;

function App() {
  const { t, i18n } = useTranslation();

  const [dateAndTime, setDateAndTime] = useState("");
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null,
  });
  const [locale, setLocale] = useState("ar");

  function handleLanguageClick() {
    if (locale === "en") {
      setLocale("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
    } else {
      setLocale("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    }
    setDateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'));
  }

  useEffect(() => {
    i18n.changeLanguage(locale);
    moment.locale(locale);
    setDateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'));

    axios.get(
      'https://api.openweathermap.org/data/2.5/weather?lat=26.8206&lon=30.8025&appid=495c8e3e48168b37220b57ada77023fc',
      {
        cancelToken: new axios.CancelToken((c) => {
          cancelAxios = c;
        }),
      }
    )
      .then(function (response) {
        const responseTemp = Math.round(response.data.main.temp - 272.15);
        const min = Math.round(response.data.main.temp_min - 272.15);
        const max = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const responseIcon = response.data.weather[0].icon;

        setTemp({
          number: responseTemp,
          min: min,
          max: max,
          description: description,
          icon: `https://openweathermap.org/img/wn/${responseIcon}@2x.png`,
        });

        console.log(min, max, description);
      })
      .catch(function (error) {
        console.log(error);
      });

    return () => {
      console.log("Canceling request...");
      if (cancelAxios) cancelAxios();
    };
  }, []);

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          <div style={{
            height: "100vh",
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column"
          }}>
            <div
              dir={locale === "ar" ? "rtl" : "ltr"}
              style={{
                width: "100%",
                background: "rgb(28 52 91 / 36%)",
                color: "white",
                padding: "10px",
                borderRadius: "15px",
                boxShadow: "0px 11px 1px rgba(0, 0, 0, 0.05)",
              }}
            >
              {/* City & Time */}
              <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between" }} dir={locale === "ar" ? "rtl" : "ltr"}>
                <Typography variant="h3" style={{ marginRight: "20px" }}>
                  {t("Egypt")}
                </Typography>
                <Typography variant="h5" style={{ marginRight: "20px" }}>
                  <h4>{dateAndTime}</h4>
                </Typography>
              </div>

              <hr />

              {/* Temperature & Description */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "0 40px",
                }}
              >
                <Typography variant="h1" style={{ color: "white", textAlign: "left" }}>
                  {temp.number ?? "--"}°C
                </Typography>

                {temp.icon ? (
                  <img src={temp.icon} alt={temp.description} />
                ) : (
                  <CloudIcon style={{ fontSize: "180px", color: "white" }} />
                )}
              </div>

              <Typography variant="h6" style={{ textTransform: "capitalize", textAlign: "center" }}>
                {t(temp.description)}
              </Typography>

              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0 40px",
              }}>
                <h5>{t("min")} : {temp.min ?? "--"}°C</h5>
                <h5>{t("max")} : {temp.max ?? "--"}°C</h5>
              </div>
            </div>

            <div style={{
              display: "flex",
              justifyContent: "center",
              width: "100%",
              backgroundColor: "blue",
              marginTop: "10px",
              borderRadius: "20px",
              padding: "5px",
            }}>
              <Button style={{ color: "white" }} variant="text" onClick={handleLanguageClick}>
                {locale === "en" ? "Arabic" : "English"}
              </Button>
            </div>
          </div>
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
