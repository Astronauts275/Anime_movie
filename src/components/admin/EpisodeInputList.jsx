// client/src/components/movie/EpisodeInputList.jsx
import React from 'react';

const EpisodeInputList = ({ episodes, setEpisodes, isSingleMovie }) => {
    const handleChange = (serverIndex, episodeIndex, event) => {
        const newEpisodes = [...episodes];
        newEpisodes[serverIndex].server_data[episodeIndex][event.target.name] = event.target.value;
        setEpisodes(newEpisodes);
    };

    const handleAddServer = () => {
        setEpisodes([
            ...episodes,
            { server_name: `Server ${episodes.length + 1}`, server_data: [] },
        ]);
    };

    const handleAddEpisode = (serverIndex) => {
        const newEpisodes = [...episodes];
        newEpisodes[serverIndex].server_data.push({
            name: `Tập ${newEpisodes[serverIndex].server_data.length + 1}`,
            slug: `tap-${newEpisodes[serverIndex].server_data.length + 1}`,
            video_url: '',
        });
        setEpisodes(newEpisodes);
    };

    const handleRemoveEpisode = (serverIndex, episodeIndex) => {
        const newEpisodes = [...episodes];
        newEpisodes[serverIndex].server_data.splice(episodeIndex, 1);
        setEpisodes(newEpisodes);
    };

    const handleRemoveServer = (serverIndex) => {
        const newEpisodes = episodes.filter((_, i) => i !== serverIndex);
        setEpisodes(newEpisodes);
    };

    return (
        <div className="space-y-4 p-4 border border-gray-300 rounded-md bg-gray-50">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Quản lý Tập phim</h3>
            {episodes.map((server, serverIndex) => {
                const serverReadOnly = isSingleMovie;
                return (
                    <div
                        key={serverIndex}
                        className="p-4 border rounded-md space-y-3 bg-white shadow-sm"
                    >
                        <div className="flex justify-between items-center">
                            <input
                                type="text"
                                placeholder="Tên server, vd: Vietsub"
                                value={server.server_name}
                                onChange={(e) => {
                                    const newEpisodes = [...episodes];
                                    newEpisodes[serverIndex].server_name = e.target.value;
                                    setEpisodes(newEpisodes);
                                }}
                                className={`font-semibold text-gray-800 border-b-2 border-gray-300 focus:border-blue-500 focus:outline-none px-2 py-1 rounded-md`}
                                readOnly={serverReadOnly}
                            />
                            {!isSingleMovie && (
                                <button
                                    type="button"
                                    onClick={() => handleRemoveServer(serverIndex)}
                                    className="text-xs text-red-500 hover:text-red-700"
                                >
                                    Xóa Server
                                </button>
                            )}
                        </div>

                        {server.server_data.map((episode, episodeIndex) => {
                            const episodeReadOnly = isSingleMovie;
                            return (
                                <div
                                    key={episodeIndex}
                                    className="grid grid-cols-1 md:grid-cols-5 gap-2 items-center"
                                >
                                    <input
                                        type="text"
                                        name="name"
                                        value={episode.name}
                                        onChange={(e) =>
                                            handleChange(serverIndex, episodeIndex, e)
                                        }
                                        className="md:col-span-1 w-full text-gray-900 border-gray-300 rounded-md shadow-sm text-sm px-2 py-1"
                                        readOnly={episodeReadOnly}
                                    />
                                    <input
                                        type="text"
                                        name="slug"
                                        value={episode.slug}
                                        onChange={(e) =>
                                            handleChange(serverIndex, episodeIndex, e)
                                        }
                                        className="md:col-span-1 w-full text-gray-900 border-gray-300 rounded-md shadow-sm text-sm px-2 py-1"
                                        readOnly={episodeReadOnly}
                                    />
                                    <input
                                        type="text"
                                        name="video_url"
                                        value={episode.video_url}
                                        onChange={(e) =>
                                            handleChange(serverIndex, episodeIndex, e)
                                        }
                                        className="md:col-span-2 w-full text-gray-900 border-gray-300 rounded-md shadow-sm text-sm px-2 py-1"
                                        readOnly={false} // luôn cho phép nhập link
                                    />
                                    {!isSingleMovie && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleRemoveEpisode(serverIndex, episodeIndex)
                                            }
                                            className="text-red-500 hover:text-red-700 text-xs justify-self-end"
                                        >
                                            Xóa
                                        </button>
                                    )}
                                </div>
                            );
                        })}

                        {!isSingleMovie && (
                            <button
                                type="button"
                                onClick={() => handleAddEpisode(serverIndex)}
                                className="mt-2 px-3 py-1 bg-green-500 text-white text-xs rounded-md hover:bg-green-600"
                            >
                                + Thêm tập
                            </button>
                        )}
                    </div>
                );
            })}

            {!isSingleMovie && (
                <button
                    type="button"
                    onClick={handleAddServer}
                    className="px-4 py-2 bg-indigo-500 text-white text-sm rounded-md hover:bg-indigo-600"
                >
                    + Thêm Server mới
                </button>
            )}
        </div>
    );
};

export default EpisodeInputList;
