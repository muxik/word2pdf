#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import path from 'path';
import fs from 'fs';
import { convertToPdf, getOutputPath } from '../src/converter.js';
import { checkLibreOffice, getInstallInstructions } from '../lib/check-libreoffice.js';

const program = new Command();

program
  .name('word2pdf')
  .description('将 Word 文档转换为 PDF')
  .version('1.0.0');

program
  .argument('<input>', '输入的 Word 文件路径')
  .option('-o, --output <file>', '输出 PDF 文件路径')
  .option('-d, --output-dir <dir>', '输出目录', '.')
  .option('-f, --force', '覆盖已存在的输出文件')
  .option('-v, --verbose', '显示详细输出')
  .action(async (input, options) => {
    try {
      // 检查 LibreOffice
      const hasLibreOffice = await checkLibreOffice();
      if (!hasLibreOffice) {
        console.error(chalk.red('错误: 未检测到 LibreOffice'));
        console.log(chalk.yellow('\n请安装 LibreOffice:'));
        const instructions = getInstallInstructions();
        console.log(`  Windows: ${instructions.windows}`);
        console.log(`  macOS: ${instructions.mac}`);
        console.log(`  Linux: ${instructions.linux}`);
        process.exit(10);
      }

      // 解析输入路径
      const inputPath = path.resolve(input);

      // 检查文件是否存在
      if (!fs.existsSync(inputPath)) {
        console.error(chalk.red(`错误: 文件不存在 - ${inputPath}`));
        process.exit(1);
      }

      // 获取输出路径
      const outputPath = getOutputPath(inputPath, {
        output: options.output,
        outputDir: options.outputDir
      });

      // 检查输出文件是否已存在
      if (fs.existsSync(outputPath) && !options.force) {
        console.error(chalk.red(`错误: 输出文件已存在 - ${outputPath}`));
        console.log(chalk.yellow('使用 --force 覆盖现有文件'));
        process.exit(1);
      }

      // 执行转换
      if (options.verbose) {
        console.log(chalk.blue(`输入: ${inputPath}`));
        console.log(chalk.blue(`输出: ${outputPath}`));
      }

      const result = await convertToPdf(inputPath, outputPath, {
        verbose: options.verbose
      });

      console.log(chalk.green(`转换成功: ${result}`));
    } catch (error) {
      console.error(chalk.red(`错误: ${error.message}`));
      process.exit(1);
    }
  });

// 检查 LibreOffice 状态命令
program
  .command('check')
  .description('检查 LibreOffice 是否可用')
  .action(async () => {
    const hasLibreOffice = await checkLibreOffice();
    if (hasLibreOffice) {
      console.log(chalk.green('✓ LibreOffice 已安装'));
    } else {
      console.log(chalk.red('✗ LibreOffice 未安装'));
      console.log(chalk.yellow('\n请安装 LibreOffice:'));
      const instructions = getInstallInstructions();
      console.log(`  Windows: ${instructions.windows}`);
      console.log(`  macOS: ${instructions.mac}`);
      console.log(`  Linux: ${instructions.linux}`);
    }
  });

program.parse();
