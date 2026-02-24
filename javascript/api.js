
const searchInput = document.getElementById('searchInput');
const audio = document.getElementById('myAudio');

//搜索音乐返回songs数组
async function searchMusic(keywords) {
  const res = await fetch(`http://localhost:3000/search?keywords=${encodeURIComponent(keywords)}`);
  const data = await res.json();
  console.log('搜索结果', data);
  return data.result?.songs || [];
}

//获取播放链接
async function getPlayUrl(songId) {
  const res = await fetch(`http://localhost:3000/song/url/v1?id=${songId}&level=standard`);
  const data = await res.json();
  console.log('播放链接', data);
  return data.data?.[0]?.url;
}

//播放歌曲,使用getPlayUrl获取实际可播放的url
async function playMusic(songId) {
  try {
    const url = await getPlayUrl(songId);
    if (!url) {
      console.error('未获取到播放链接');
      return;
    }
    audio.src = url;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => console.warn('浏览器阻止了自动播放：', err));
    }
  } catch (err) {
    console.error('播放失败', err);
  }
}

//输入回车自动播放第一歌
searchInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter' || event.keyCode === 13) {
        event.preventDefault(); //阻止默认的表单提交行为
        const keywords = searchInput.value.trim();//trim()去掉前后空格
        if (!keywords) return;
        searchMusic(keywords)
          .then(songs => {
            console.log('搜索结果:', songs);
            if (songs && songs.length > 0 && songs[0].id) {
              return playMusic(songs[0].id);
            } else {
              console.log('没有搜索到歌曲');
            }
          })
          .catch(error => {
            console.error('搜索失败:', error);
          });
    }
});

