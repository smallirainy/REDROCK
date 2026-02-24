async function searchSongs(keyword) {
    
    try {
        const url =`http://localhost:3000/search?keywords=${encodeURIComponent(keywords)}`;
        const response = await fetch(url);
        const data = await response.json();
        console.log('搜索结果:', data);
        return data;
    } catch (error) {
        console.error('搜索失败:', error);
        throw error;
    }
}


async function getSongUrl(songId) {
    try {
        const url = `http://localhost:3000/song/url?id=${songId}&level=standard`;
    const response = await fetch(url);
    const data = await response.json();
    console.log('歌曲URL:', data);
    return data;
    } catch (error) {
        console.error('获取歌曲URL失败:', error);
        throw error;
    }
    
    
}
