// 의존성 주입으로 설치한 express 프레임워크 객체 참조
// npm i express : express 프레임워크 설치
// npm i -D express : dependencies(package.json)없이 express 프레임워크 설치
var express = require('express');
var router = express.Router(); 

// 카렌더 페이지
// http://localhost:3000/calendar
router.get('/', function(req, res, next) 
{
  res.send('카렌더 페이지');
});

// 카렌더 - 일정버전 1
// http://localhost:3000/calendar/calendar1
router.get('/calendar1', function(req, res, next) 
{
  res.render('index', {title: '일정버전 1', pageName: 'pages/calendar/calendar1.ejs'})
});

// 카렌더 - 일정버전 2
// http://localhost:3000/calendar/calendar2
router.get('/calendar2', function(req, res, next) 
{
  res.render('index', {title: '일정버전 2', pageName: 'pages/calendar/calendar2.ejs'})
});

// 카렌더 - 일정버전 3
// http://localhost:3000/calendar/calendar3
router.get('/calendar3', function(req, res, next) 
{
  res.render('index', {title: '일정버전 3', pageName: 'pages/calendar/calendar3.ejs'})
});

// 현재 파일을 외부에서 사용할 수 있도록 내보내는(export) 객체
module.exports = router;