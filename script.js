// 当 DOM 内容加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    const dockerRunCommand = document.getElementById('dockerRunCommand');
    const copyButton = document.getElementById('copyButton');
    
    // 为输入框添加输入事件监听器
    dockerRunCommand.addEventListener('input', convertToCompose);
    // 为复制按钮添加点击事件监听器
    copyButton.addEventListener('click', copyToClipboard);
    // 为复制按钮添加鼠标离开事件监听器
    copyButton.addEventListener('mouseleave', resetCopyButton);
});

// 将 Docker Run 命令转换为 Docker Compose
function convertToCompose() {
    const dockerRunCommand = document.getElementById('dockerRunCommand').value;
    const composeOutput = document.getElementById('composeOutput');

    // 如果输入为空，清空输出并返回
    if (!dockerRunCommand.trim()) {
        composeOutput.textContent = '';
        return;
    }

    // 解析 docker run 命令
    const parts = dockerRunCommand.split(' ');
    let serviceName = 'myservice';
    let image = '';
    let ports = [];
    let volumes = [];
    let environment = [];
    let command = '';
    let gpus = '';
    let extraParams = {};
    let restart = '';

    // 遍历命令部分并解析
    for (let i = 0; i < parts.length; i++) {
        switch (parts[i]) {
            case '-p':
            case '--publish':
                ports.push(parts[++i]);
                break;
            case '-v':
            case '--volume':
                let volume = parts[++i];
                let [hostPath, containerPath] = volume.split(':');
                // 确保主机路径以 './' 开头
                if (!hostPath.startsWith('./') && !hostPath.startsWith('/')) {
                    hostPath = './' + hostPath;
                } else if (hostPath.startsWith('/')) {
                    hostPath = './' + hostPath.slice(1);
                }
                volumes.push(`${hostPath}:${containerPath}`);
                break;
            case '-e':
            case '--env':
                environment.push(parts[++i]);
                break;
            case '--name':
                serviceName = parts[++i];
                break;
            case '--gpus':
                gpus = parts[++i];
                break;
            default:
                if (parts[i].startsWith('--')) {
                    let param = parts[i].substring(2);
                    let value = parts[i+1] && !parts[i+1].startsWith('-') ? parts[++i] : 'true';
                    extraParams[param] = value;
                } else if (!image && parts[i].includes('/')) {
                    image = parts[i];
                } else if (image) {
                    command += parts[i] + ' ';
                }
        }
    }

    // 在解析完所有参数后，检查是否存在 restart 参数
    if (!restart) {
        restart = 'always';
    }

    // 生成 docker-compose.yml 内容
    let composeContent = 'version: "3"\n';
    composeContent += 'services:\n';
    composeContent += `  ${serviceName}:\n`;
    composeContent += `    image: ${image}\n`;

    // 添加端口映射
    if (ports.length > 0) {
        composeContent += '    ports:\n';
        ports.forEach(port => {
            composeContent += `      - "${port}"\n`;
        });
    }

    // 添加卷挂载
    if (volumes.length > 0) {
        composeContent += '    volumes:\n';
        volumes.forEach(volume => {
            composeContent += `      - ${volume}\n`;
        });
    }

    // 添加环境变量
    if (environment.length > 0) {
        composeContent += '    environment:\n';
        environment.forEach(env => {
            composeContent += `      - ${env}\n`;
        });
    }

    // 添加 GPU 配置
    if (gpus) {
        composeContent += '    deploy:\n';
        composeContent += '      resources:\n';
        composeContent += '        reservations:\n';
        composeContent += '          devices:\n';
        composeContent += `            - driver: nvidia\n`;
        composeContent += `              count: ${gpus === 'all' ? 'all' : 1}\n`;
        composeContent += `              capabilities: [gpu]\n`;
    }

    // 添加额外参数
    for (let param in extraParams) {
        composeContent += `    ${param}: ${extraParams[param]}\n`;
    }

    // 添加命令
    if (command.trim()) {
        composeContent += `    command: ${command.trim()}\n`;
    }

    // 添加 restart 配置
    if (restart) {
        composeContent += `    restart: ${restart}\n`;
    }

    // 更新输出内容
    composeOutput.textContent = composeContent;
}

// 复制到剪贴板
function copyToClipboard() {
    const composeOutput = document.getElementById('composeOutput');
    const textArea = document.createElement('textarea');
    textArea.value = composeOutput.textContent;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    
    // 显示复制成功的提示
    const copyButton = document.getElementById('copyButton');
    copyButton.textContent = '已复制';
    copyButton.style.backgroundColor = '#4CAF50'; // 绿色背景表示成功
}

// 重置复制按钮
function resetCopyButton() {
    const copyButton = document.getElementById('copyButton');
    copyButton.textContent = '复制';
    copyButton.style.backgroundColor = ''; // 恢复原来的背景色
}

// 在 DOMContentLoaded 事件中设置复制按钮的初始文本
document.addEventListener('DOMContentLoaded', function() {
    const copyButton = document.getElementById('copyButton');
    copyButton.textContent = '复制';
});