var gulp = require('gulp');
var concat = require('gulp-concat');
var cleanCSS = require('gulp-clean-css');
var uglify = require('gulp-uglify');

function css() {
  return gulp.src('src/*.css')
    .pipe(cleanCSS())
    .pipe(concat('calendar-heatmap.min.css'))
    .pipe(gulp.dest('./dist'));
}

function js() {
  return gulp.src('src/*.js')
    .pipe(uglify())
    .pipe(concat('calendar-heatmap.min.js'))
    .pipe(gulp.dest('./dist'));
}

var build = gulp.parallel(js, css);

function watch() {
  return gulp.watch('src/**/*.+(js|html|css)', build);
}

exports.css = css;
exports.js = js;
exports.build = build;
exports.watch = watch;
exports.default = build;
