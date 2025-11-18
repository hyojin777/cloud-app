// 웹 어플리케이션을 위한 기본 설정을 가짐
// 모듈을 로딩하고 탬플릿 엔진 설정하며, 라우트 설정함
// 상단부에는 사용할 모듈을 로딩하는 코드 작성
// 외부 모듈을 해당 파일에 사용하고 싶다면 require()함수 호출함
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// 루트 설정 1
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var calendarRouter = require('./routes/calendar');
var youtubeRouter = require('./routes/youtube');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// 루트 설정 2
app.use('/', indexRouter); // 홈, 로그인 페이지
app.use('/users', usersRouter); // 나머지 페이지
app.use('/calendar', calendarRouter); // 카렌더
app.use('/youtube', youtubeRouter); // 유튜브

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
