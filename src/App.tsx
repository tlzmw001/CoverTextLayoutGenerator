import React, { useState, useRef } from 'react';
import { Download, Image as ImageIcon, Copy, Check, ImageDown } from 'lucide-react';
import * as htmlToImage from 'html-to-image';

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="border-t border-gray-200 pt-6">
    <h3 className="text-sm font-bold text-gray-900 mb-4">{title}</h3>
    {children}
  </div>
);

export default function App() {
  const [bgUrl, setBgUrl] = useState('https://picsum.photos/seed/cover/1920/1080');
  const [canvasPreset, setCanvasPreset] = useState('1880x800');
  const [canvasWidth, setCanvasWidth] = useState(1880);
  const [canvasHeight, setCanvasHeight] = useState(800);

  const [posX, setPosX] = useState(25);
  const [posY, setPosY] = useState(50);
  const [textAreaWidth, setTextAreaWidth] = useState(50);
  const [textAlign, setTextAlign] = useState<'left'|'center'|'right'>('center');
  
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handlePresetChange = (val: string) => {
    setCanvasPreset(val);
    if (val === 'custom') return;
    const [w, h] = val.split('x').map(Number);
    setCanvasWidth(w);
    setCanvasHeight(h);
  };
  
  const [mainTitle, setMainTitle] = useState('打造爆款封面的\n终极排版指南');
  const [mainSize, setMainSize] = useState(90);
  const [mainWeight, setMainWeight] = useState(900);
  const [mainColorType, setMainColorType] = useState<'solid'|'gradient'>('solid');
  const [mainColor, setMainColor] = useState('#FFFFFF');
  const [mainGradientStart, setMainGradientStart] = useState('#FFD700');
  const [mainGradientEnd, setMainGradientEnd] = useState('#FF8C00');
  const [mainGradientAngle, setMainGradientAngle] = useState(90);
  const [mainHighlight, setMainHighlight] = useState('爆款封面');
  const [mainHighlightColor, setMainHighlightColor] = useState('#FFD700');
  const [mainStroke, setMainStroke] = useState('');

  const [subTitle, setSubTitle] = useState('零基础也能轻松掌握的设计秘籍');
  const [subSize, setSubSize] = useState(48);
  const [subWeight, setSubWeight] = useState(700);
  const [subColorType, setSubColorType] = useState<'solid'|'gradient'>('solid');
  const [subColor, setSubColor] = useState('#E0E0E0');
  const [subGradientStart, setSubGradientStart] = useState('#00C6FF');
  const [subGradientEnd, setSubGradientEnd] = useState('#0072FF');
  const [subGradientAngle, setSubGradientAngle] = useState(90);
  const [subHighlight, setSubHighlight] = useState('零基础');
  const [subHighlightColor, setSubHighlightColor] = useState('#FFD700');
  const [subStroke, setSubStroke] = useState('');

  const [copied, setCopied] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setBgUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getFinalSize = (text: string, baseSize: number, threshold: number, shrinkFactor: number, minSize: number) => {
    const textLen = text.replace(/\n/g, '').length;
    if (textLen > threshold) {
      return Math.max(minSize, baseSize - (textLen - threshold) * shrinkFactor);
    }
    return baseSize;
  };

  const processText = (text: string, highlight: string, highlightColor: string) => {
    let html = text.replace(/\n/g, '<br>');
    if (highlight && highlightColor) {
      const escapedHighlight = highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(${escapedHighlight})`, 'g');
      html = html.replace(regex, `<span style="color:${highlightColor}; -webkit-text-fill-color:${highlightColor};">$1</span>`);
    }
    return html;
  };

  const generateHTML = () => {
    const finalMainSize = getFinalSize(mainTitle, mainSize, 8, 4, 50);
    const finalSubSize = getFinalSize(subTitle, subSize, 12, 2, 28);
    
    const mainHtml = processText(mainTitle, mainHighlight, mainHighlightColor);
    const subHtml = subTitle ? processText(subTitle, subHighlight, subHighlightColor) : '';

    const mainColorCss = mainColorType === 'gradient' 
      ? `background-image: linear-gradient(${mainGradientAngle}deg, ${mainGradientStart}, ${mainGradientEnd}); -webkit-background-clip: text; background-clip: text; color: transparent;`
      : `color: ${mainColor};`;
      
    const subColorCss = subColorType === 'gradient'
      ? `background-image: linear-gradient(${subGradientAngle}deg, ${subGradientStart}, ${subGradientEnd}); -webkit-background-clip: text; background-clip: text; color: transparent;`
      : `color: ${subColor};`;

    return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Cover Layout</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  .cover{position:relative;width:${canvasWidth}px;height:${canvasHeight}px;overflow:hidden;font-family:"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif}
  .cover .bg{width:100%;height:100%;object-fit:cover;display:block}
  .text-area{
    position:absolute;
    top:${posY}%;
    left:${posX}%;
    transform:translate(-${posX}%, -${posY}%);
    width:${textAreaWidth}%;
    display:flex;
    flex-direction:column;
    align-items:${textAlign === 'left' ? 'flex-start' : textAlign === 'right' ? 'flex-end' : 'center'};
  }
  .main-title{
    font-size:${finalMainSize}px;
    font-weight:${mainWeight};
    ${mainColorCss}
    ${mainStroke ? `-webkit-text-stroke: ${mainStroke};` : ''}
    text-shadow:3px 3px 10px rgba(0,0,0,0.5);
    line-height:1.2;
    text-align:${textAlign};
    word-break:break-word;
    max-width:100%;
  }
  .sub-title{
    font-size:${finalSubSize}px;
    font-weight:${subWeight};
    ${subColorCss}
    ${subStroke ? `-webkit-text-stroke: ${subStroke};` : ''}
    text-shadow:2px 2px 8px rgba(0,0,0,0.4);
    margin-top:15px;
    text-align:${textAlign};
    word-break:break-word;
    max-width:100%;
  }
</style>
</head>
<body>
<div class="cover">
  <img class="bg" src="${bgUrl}" alt="background" crossorigin="anonymous">
  <div class="text-area">
    <div class="main-title">${mainHtml}</div>
    ${subTitle ? `<div class="sub-title">${subHtml}</div>` : ''}
  </div>
</div>
</body>
</html>`;
  };

  const getPreviewHTML = () => {
    const baseHtml = generateHTML();
    return baseHtml.replace('</head>', `
      <style>
        body { margin: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; background: transparent; overflow: hidden; }
        .cover-wrapper { width: ${canvasWidth}px; height: ${canvasHeight}px; transform-origin: top left; }
      </style>
      <script>
        function scaleCover() {
          const wrapper = document.querySelector('.cover-wrapper');
          if (!wrapper) return;
          const scale = Math.min((window.innerWidth - 40) / ${canvasWidth}, (window.innerHeight - 40) / ${canvasHeight});
          wrapper.style.transform = 'scale(' + scale + ')';
          
          // Center it
          const scaledWidth = ${canvasWidth} * scale;
          const scaledHeight = ${canvasHeight} * scale;
          wrapper.style.position = 'absolute';
          wrapper.style.left = '50%';
          wrapper.style.top = '50%';
          wrapper.style.marginLeft = -(scaledWidth / 2) / scale + 'px';
          wrapper.style.marginTop = -(scaledHeight / 2) / scale + 'px';
        }
        window.addEventListener('resize', scaleCover);
        window.addEventListener('DOMContentLoaded', scaleCover);
      </script>
    </head>`).replace('<div class="cover">', '<div class="cover-wrapper"><div class="cover">').replace('</body>', '</div></body>');
  };

  const copyHtml = () => {
    navigator.clipboard.writeText(generateHTML());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadHtml = () => {
    const blob = new Blob([generateHTML()], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cover.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadImage = async () => {
    if (!iframeRef.current) return;
    const iframeDoc = iframeRef.current.contentDocument;
    if (!iframeDoc) return;
    
    const coverEl = iframeDoc.querySelector('.cover') as HTMLElement;
    if (!coverEl) return;

    try {
      const dataUrl = await htmlToImage.toPng(coverEl, { 
        cacheBust: true,
        style: { transform: 'none' } // Ensure no scaling is applied during capture
      });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'cover.png';
      a.click();
    } catch (err) {
      console.error('Failed to generate image', err);
      alert('生成图片失败，请尝试使用本地上传的图片以避免跨域问题。');
    }
  };

  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden font-sans text-gray-900">
      {/* Sidebar */}
      <div className="w-[400px] h-full bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0 shadow-sm z-10">
        <div className="p-6 space-y-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">封面排版生成器</h1>
            <p className="text-sm text-gray-500">自由控制画布尺寸与文字位置</p>
          </div>

          <Section title="画布尺寸">
            <div className="space-y-3">
              <select 
                value={canvasPreset} 
                onChange={e => handlePresetChange(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="1880x800">1880 × 800 (公众号/小红书横版)</option>
                <option value="1920x1080">1920 × 1080 (16:9 视频封面)</option>
                <option value="1080x1920">1080 × 1920 (9:16 竖版视频)</option>
                <option value="1080x1080">1080 × 1080 (1:1 社交媒体)</option>
                <option value="1280x720">1280 × 720 (720p 视频)</option>
                <option value="custom">自定义尺寸...</option>
              </select>
              {canvasPreset === 'custom' && (
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-xs text-gray-500 mb-1">宽度 (px)</label>
                    <input type="number" value={canvasWidth} onChange={e => setCanvasWidth(Number(e.target.value))} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs text-gray-500 mb-1">高度 (px)</label>
                    <input type="number" value={canvasHeight} onChange={e => setCanvasHeight(Number(e.target.value))} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                  </div>
                </div>
              )}
            </div>
          </Section>

          <Section title="背景图">
            <div className="space-y-3">
              <input 
                type="text" 
                value={bgUrl} 
                onChange={e => setBgUrl(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="图片 URL"
              />
              <div className="relative">
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="flex items-center justify-center gap-2 w-full p-2 border border-dashed border-gray-400 rounded-md text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                  <ImageIcon size={16} />
                  上传本地图片
                </div>
              </div>
            </div>
          </Section>

          <Section title="排版与位置">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">水平位置 X ({posX}%)</label>
                <input 
                  type="range" min="0" max="100" 
                  value={posX} 
                  onChange={e => setPosX(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">垂直位置 Y ({posY}%)</label>
                <input 
                  type="range" min="0" max="100" 
                  value={posY} 
                  onChange={e => setPosY(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">文字容器宽度 ({textAreaWidth}%)</label>
                <input 
                  type="range" min="10" max="100" 
                  value={textAreaWidth} 
                  onChange={e => setTextAreaWidth(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">文字对齐方式</label>
                <div className="flex gap-2">
                  {['left', 'center', 'right'].map(align => (
                    <button 
                      key={align}
                      onClick={() => setTextAlign(align as any)}
                      className={`flex-1 py-1.5 text-sm rounded border transition-colors ${textAlign === align ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium' : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'}`}
                    >
                      {align === 'left' ? '左对齐' : align === 'center' ? '居中' : '右对齐'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Section>

          <Section title="主标题">
            <div className="space-y-4">
              <textarea 
                value={mainTitle} 
                onChange={e => setMainTitle(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md text-sm h-20 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                placeholder="输入主标题..."
              />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">字号 (px)</label>
                  <input type="number" value={mainSize} onChange={e => setMainSize(Number(e.target.value))} className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">字重</label>
                  <select value={mainWeight} onChange={e => setMainWeight(Number(e.target.value))} className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all">
                    <option value={400}>400 (Normal)</option>
                    <option value={500}>500 (Medium)</option>
                    <option value={600}>600 (SemiBold)</option>
                    <option value={700}>700 (Bold)</option>
                    <option value={800}>800 (ExtraBold)</option>
                    <option value={900}>900 (Black)</option>
                  </select>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
                <div className="flex items-center gap-4 mb-2">
                  <label className="flex items-center gap-1 text-sm cursor-pointer">
                    <input type="radio" checked={mainColorType === 'solid'} onChange={() => setMainColorType('solid')} className="accent-blue-600" /> 纯色
                  </label>
                  <label className="flex items-center gap-1 text-sm cursor-pointer">
                    <input type="radio" checked={mainColorType === 'gradient'} onChange={() => setMainColorType('gradient')} className="accent-blue-600" /> 渐变色
                  </label>
                </div>
                
                {mainColorType === 'solid' ? (
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">颜色</label>
                    <div className="flex gap-2">
                      <input type="color" value={mainColor} onChange={e => setMainColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0 p-0" />
                      <input type="text" value={mainColor} onChange={e => setMainColor(e.target.value)} className="flex-1 p-2 border border-gray-300 rounded-md text-sm uppercase focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">起始色</label>
                        <div className="flex gap-2">
                          <input type="color" value={mainGradientStart} onChange={e => setMainGradientStart(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0 p-0" />
                          <input type="text" value={mainGradientStart} onChange={e => setMainGradientStart(e.target.value)} className="flex-1 p-2 border border-gray-300 rounded-md text-sm uppercase focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">终止色</label>
                        <div className="flex gap-2">
                          <input type="color" value={mainGradientEnd} onChange={e => setMainGradientEnd(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0 p-0" />
                          <input type="text" value={mainGradientEnd} onChange={e => setMainGradientEnd(e.target.value)} className="flex-1 p-2 border border-gray-300 rounded-md text-sm uppercase focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">渐变角度 ({mainGradientAngle}°)</label>
                      <input type="range" min="0" max="360" value={mainGradientAngle} onChange={e => setMainGradientAngle(Number(e.target.value))} className="w-full accent-blue-600" />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">高亮文字</label>
                  <input type="text" value={mainHighlight} onChange={e => setMainHighlight(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="需变色的词" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">高亮颜色</label>
                  <div className="flex gap-2">
                    <input type="color" value={mainHighlightColor} onChange={e => setMainHighlightColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0 p-0" />
                    <input type="text" value={mainHighlightColor} onChange={e => setMainHighlightColor(e.target.value)} className="flex-1 p-2 border border-gray-300 rounded-md text-sm uppercase focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">文字描边 (-webkit-text-stroke)</label>
                <input type="text" value={mainStroke} onChange={e => setMainStroke(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="例如: 2px #000" />
              </div>
            </div>
          </Section>

          <Section title="副标题 (留空则隐藏)">
            <div className="space-y-4">
              <textarea 
                value={subTitle} 
                onChange={e => setSubTitle(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md text-sm h-16 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                placeholder="输入副标题..."
              />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">字号 (px)</label>
                  <input type="number" value={subSize} onChange={e => setSubSize(Number(e.target.value))} className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">字重</label>
                  <select value={subWeight} onChange={e => setSubWeight(Number(e.target.value))} className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all">
                    <option value={400}>400</option>
                    <option value={500}>500</option>
                    <option value={600}>600</option>
                    <option value={700}>700</option>
                    <option value={800}>800</option>
                    <option value={900}>900</option>
                  </select>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
                <div className="flex items-center gap-4 mb-2">
                  <label className="flex items-center gap-1 text-sm cursor-pointer">
                    <input type="radio" checked={subColorType === 'solid'} onChange={() => setSubColorType('solid')} className="accent-blue-600" /> 纯色
                  </label>
                  <label className="flex items-center gap-1 text-sm cursor-pointer">
                    <input type="radio" checked={subColorType === 'gradient'} onChange={() => setSubColorType('gradient')} className="accent-blue-600" /> 渐变色
                  </label>
                </div>
                
                {subColorType === 'solid' ? (
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">颜色</label>
                    <div className="flex gap-2">
                      <input type="color" value={subColor} onChange={e => setSubColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0 p-0" />
                      <input type="text" value={subColor} onChange={e => setSubColor(e.target.value)} className="flex-1 p-2 border border-gray-300 rounded-md text-sm uppercase focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">起始色</label>
                        <div className="flex gap-2">
                          <input type="color" value={subGradientStart} onChange={e => setSubGradientStart(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0 p-0" />
                          <input type="text" value={subGradientStart} onChange={e => setSubGradientStart(e.target.value)} className="flex-1 p-2 border border-gray-300 rounded-md text-sm uppercase focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">终止色</label>
                        <div className="flex gap-2">
                          <input type="color" value={subGradientEnd} onChange={e => setSubGradientEnd(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0 p-0" />
                          <input type="text" value={subGradientEnd} onChange={e => setSubGradientEnd(e.target.value)} className="flex-1 p-2 border border-gray-300 rounded-md text-sm uppercase focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">渐变角度 ({subGradientAngle}°)</label>
                      <input type="range" min="0" max="360" value={subGradientAngle} onChange={e => setSubGradientAngle(Number(e.target.value))} className="w-full accent-blue-600" />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">高亮文字</label>
                  <input type="text" value={subHighlight} onChange={e => setSubHighlight(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="需变色的词" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">高亮颜色</label>
                  <div className="flex gap-2">
                    <input type="color" value={subHighlightColor} onChange={e => setSubHighlightColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0 p-0" />
                    <input type="text" value={subHighlightColor} onChange={e => setSubHighlightColor(e.target.value)} className="flex-1 p-2 border border-gray-300 rounded-md text-sm uppercase focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">文字描边</label>
                <input type="text" value={subStroke} onChange={e => setSubStroke(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="例如: 2px #000" />
              </div>
            </div>
          </Section>
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 bg-gray-100 p-8 flex flex-col items-center overflow-hidden relative">
        <div className="w-full max-w-5xl flex justify-between items-center mb-6 z-10">
          <h2 className="text-xl font-bold text-gray-800">实时预览 ({canvasWidth} × {canvasHeight})</h2>
          <div className="flex gap-3">
            <button onClick={copyHtml} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors text-sm font-medium">
              {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
              {copied ? '已复制' : '复制代码'}
            </button>
            <button onClick={downloadHtml} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition-colors text-sm font-medium">
              <Download size={16} />
              下载 HTML
            </button>
            <button onClick={downloadImage} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg shadow-sm hover:bg-emerald-700 transition-colors text-sm font-medium">
              <ImageDown size={16} />
              保存图片
            </button>
          </div>
        </div>
        
        <div className="flex-1 w-full flex items-center justify-center relative bg-gray-200/50 rounded-xl border border-gray-300/50 overflow-hidden shadow-inner">
          <iframe 
            ref={iframeRef}
            srcDoc={getPreviewHTML()} 
            className="w-full h-full border-0"
            title="Preview"
          />
        </div>
      </div>
    </div>
  );
}

