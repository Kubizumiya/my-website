import Client from 'ssh2-sftp-client';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const config = {
  host: 'zhopa.ru',
  port: 22,
  username: 'zhopich',
  password: '534662345',
  remotePath: '/', // или укажите нужную папку на сервере
  localPath: path.join(__dirname, 'dist')
};

async function deploy() {
  const sftp = new Client();
  try {
    await sftp.connect(config);
    console.log('Connected to SFTP server');

    // Загрузка файлов
    await sftp.uploadDir(config.localPath, config.remotePath);
    console.log('Files uploaded successfully');
  } catch (err) {
    console.error('Error:', err);
  } finally {
    sftp.end();
  }
}

deploy(); 