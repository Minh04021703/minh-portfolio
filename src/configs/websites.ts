import type { WebsitesData } from "~/types";

const websites: WebsitesData = {
  favorites: {
    title: "Contact me",
    sites: [
      {
        id: "my-email",
        title: "Email",
        img: "img/sites/gmail.svg",
        link: "mailto:anhminh200437@gmail.com",
      },
      {
        id: "my-instagram",
        title: "Instagram",
        img: "img/ui/Instagram.jpg",
        link: "https://instagram.com/min_h042",
      },
      {
        id: "my-whatsapp",
        title: "WhatsApp",
        img: "img/sites/whatsapp.svg",
        link: "https://wa.me/0347002964",
      },
      {
        id: "my-wechat",
        title: "WeChat",
        img: "img/ui/wechat.png",
        link: "https://u.wechat.com/kKnb6u2ahXr-imoj3R-z8eQ?s=2",
      },
    ],
  },
  freq: {
    title: "Frequently Visited",
    sites: [
      {
        id: "github",
        title: "Github",
        img: "img/sites/github.svg",
        link: "https://github.com/",
      },
      {
        id: "pinterest",
        title: "Pinterest",
        img: "img/sites/pinterest.svg",
        link: "https://www.pinterest.com/",
      },
      {
        id: "reddit",
        title: "Reddit",
        img: "img/sites/reddit.svg",
        link: "https://www.reddit.com/",
      },
    ],
  },
};

export default websites;
