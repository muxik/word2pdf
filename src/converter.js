import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import fs from 'fs';

const execAsync = promisify(exec);

export async function convertToPdf(inputPath, outputPath, options = {}) {
  const { verbose = false } = options;

  // 验证输入文件
  if (!fs.existsSync(inputPath)) {
    throw new Error(`文件不存在: ${inputPath}`);
  }

  const ext = path.extname(inputPath).toLowerCase();
  if (ext !== '.docx' && ext !== '.doc') {
    throw new Error(`不支持的文件格式: ${ext}。仅支持 .docx 和 .doc`);
  }

  // 获取输出目录
  const outputDir = path.dirname(outputPath);

  // 确保输出目录存在
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // 调用 LibreOffice
  const command = `soffice --headless --convert-to pdf --outdir "${outputDir}" "${inputPath}"`;

  if (verbose) {
    console.log(`执行命令: ${command}`);
  }

  try {
    await execAsync(command, { timeout: 120000 });

    // LibreOffice 会生成与输入文件同名的 PDF
    const expectedPdf = path.join(outputDir, path.basename(inputPath, ext) + '.pdf');

    // 检查生成的 PDF 是否存在
    if (!fs.existsSync(expectedPdf)) {
      throw new Error('转换失败：未生成 PDF 文件');
    }

    return expectedPdf;
  } catch (error) {
    throw new Error(`转换失败: ${error.message}`);
  }
}

export function getOutputPath(inputPath, options = {}) {
  const { output, outputDir } = options;
  const ext = path.extname(inputPath);
  const baseName = path.basename(inputPath, ext);

  if (output) {
    return path.resolve(output);
  }

  if (outputDir) {
    return path.join(path.resolve(outputDir), baseName + '.pdf');
  }

  // 默认输出到输入文件同目录
  return path.join(path.dirname(path.resolve(inputPath)), baseName + '.pdf');
}
