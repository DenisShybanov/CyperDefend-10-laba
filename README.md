CREATE USER camp_web_user;
GRANT SELECT, INSERT ON bookings TO camp_web_user;
REVOKE DROP, DELETE, ALTER;
Це для виконання 3 завдання теоретично що треба робити у справжньому проєкті SQL Injection