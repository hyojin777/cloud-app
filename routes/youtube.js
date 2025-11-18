var express = require('express');
var router = express.Router(); 

// 유튜브 페이지
// http://localhost:3000/youtube
router.get('/', function(req, res, next) 
{
  res.send('유튜브 페이지');
});

// 유튜브 - 버전 1 (인기 동영상)
// http://localhost:3000/youtube/youtube1
router.get('/youtube1', function(req, res, next) 
{
  res.render('index', {title: '인기 동영상', pageName: 'pages/youtube/youtube1.ejs'})
});

// 유튜브 - 버전 2 (동영상 검색)
// http://localhost:3000/youtube/youtube2
router.get('/youtube2', function(req, res, next) 
{
  res.render('index', {title: '동영상 검색', pageName: 'pages/youtube/youtube2.ejs'})
});

// 유튜브 - 버전 3 (쇼츠 검색)
// http://localhost:3000/youtube/youtube3
router.get('/youtube3', function(req, res, next) 
{
  res.render('index', {title: '쇼츠 검색', pageName: 'pages/youtube/youtube3.ejs'})
});

module.exports = router;