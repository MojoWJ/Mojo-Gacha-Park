// Six equal-probability variants. Stable IDs preserve existing collections.
window.PRIZES = [
  {
    "id": "mojo-01",
    "name": "黄色款",
    "color": "#ffd630",
    "accent": "#303030",
    "weight": 1,
    "description": "MOJO HOLIDAY 多彩旅程便携行李吊牌",
    "image": "assets/tag-reveals/yellow.webp"
  },
  {
    "id": "mojo-02",
    "name": "红色款",
    "color": "#f34755",
    "accent": "#5baee1",
    "weight": 1,
    "description": "MOJO HOLIDAY 多彩旅程便携行李吊牌",
    "image": "assets/tag-reveals/red.webp"
  },
  {
    "id": "mojo-03",
    "name": "紫色款",
    "color": "#7270c7",
    "accent": "#d1e943",
    "weight": 1,
    "description": "MOJO HOLIDAY 多彩旅程便携行李吊牌",
    "image": "assets/tag-reveals/purple.webp"
  },
  {
    "id": "mojo-04",
    "name": "深蓝色款",
    "color": "#23374f",
    "accent": "#f36570",
    "weight": 1,
    "description": "MOJO HOLIDAY 多彩旅程便携行李吊牌",
    "image": "assets/tag-reveals/navy.webp"
  },
  {
    "id": "mojo-05",
    "name": "橘色款",
    "color": "#f1843d",
    "accent": "#92ce62",
    "weight": 1,
    "description": "MOJO HOLIDAY 多彩旅程便携行李吊牌",
    "image": "assets/tag-reveals/orange.webp"
  },
  {
    "id": "mojo-06",
    "name": "白色款",
    "color": "#f3ead5",
    "accent": "#ed8ca8",
    "weight": 1,
    "description": "MOJO HOLIDAY 多彩旅程便携行李吊牌",
    "image": "assets/tag-reveals/white.webp"
  }
];
window.prizeArt = p => `<img src="${p.image}" alt="${p.name}行李牌A面和B面展示图" style="width:100%;height:100%;object-fit:contain">`;
