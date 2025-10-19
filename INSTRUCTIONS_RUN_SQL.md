# Instructions to Run SQL Script for Database Setup

Since the `psql` command-line tool is not installed or recognized on your system, please follow one of the options below to run the SQL script `scripts/01-create-tables.sql` to create the necessary tables in your PostgreSQL database.

## Option 1: Using pgAdmin (GUI Tool)

1. Download and install pgAdmin from https://www.pgadmin.org/download/
2. Open pgAdmin and connect to your PostgreSQL server using your credentials.
3. Open the Query Tool from the pgAdmin interface.
4. Open the file `scripts/01-create-tables.sql` in a text editor and copy its contents.
5. Paste the SQL script into the Query Tool editor.
6. Execute the query to create the tables.

## Option 2: Using DBeaver (GUI Tool)

1. Download and install DBeaver from https://dbeaver.io/download/
2. Connect to your PostgreSQL database.
3. Open a SQL Editor window.
4. Open the file `scripts/01-create-tables.sql` and copy its contents.
5. Paste the SQL script into the editor.
6. Run the script to create the tables.

## Option 3: Install psql Command-Line Tool

### Windows

1. Download and install PostgreSQL from https://www.postgresql.org/download/windows/
2. During installation, ensure the "Command Line Tools" option is selected.
3. After installation, open a new Command Prompt or PowerShell window.
4. Run the following command to execute the SQL script (replace placeholders accordingly):

```bash
psql -d your_database_name -U your_username -f path\to\scripts\01-create-tables.sql
```

### macOS

1. Install PostgreSQL via Homebrew:

```bash
brew install postgresql
```

2. Run the SQL script:

```bash
psql -d your_database_name -U your_username -f /path/to/scripts/01-create-tables.sql
```

### Linux

1. Install PostgreSQL client tools using your package manager, e.g., for Ubuntu:

```bash
sudo apt-get install postgresql-client
```

2. Run the SQL script:

```bash
psql -d your_database_name -U your_username -f /path/to/scripts/01-create-tables.sql
```

---

If you need further assistance with any of these steps, please let me know.
