<?php  // Moodle configuration file

unset($CFG);
global $CFG;
$CFG = new stdClass();

$CFG->dbtype    = 'mariadb';
$CFG->dblibrary = 'native';
$CFG->dbhost    = '127.0.0.1';
$CFG->dbname    = 'moodle';
$CFG->dbuser    = 'moodleuser';
$CFG->dbpass    = 'practicante2025';
$CFG->prefix    = 'mdl_';
$CFG->dboptions = array (
  'dbpersist' => 0,
  'dbport' => 3306,
  'dbsocket' => '',
  'dbcollation' => 'utf8mb4_unicode_ci',
);

$CFG->wwwroot   = 'http://10.3.8.206';
$CFG->dataroot  = '/var/moodledata';
$CFG->admin     = 'admin';
$CFG->dirroot	= '/var/www/html/moodle';
$CFG->directorypermissions = 0777;
require_once(__DIR__ . '/lib/setup.php');
$CFG->debug = 32767;
$CFG->debugdisplay = 1;
// There is no php closing tag in this file,
// it is intentional because it prevents trailing whitespace problems!
